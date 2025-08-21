export interface EmailData {
  sender: string;
  subject: string;
  snippet: string;
}

export interface ClassificationRule {
  id: string;
  name: string;
  category: string;
  conditions: RuleCondition[];
  priority: number;
  active: boolean;
  createdAt: string;
}

export interface RuleCondition {
  field: 'sender' | 'subject' | 'domain' | 'keywords';
  operator: 'contains' | 'equals' | 'startsWith' | 'endsWith' | 'regex';
  value: string;
  caseSensitive?: boolean;
}

export interface UserCorrection {
  originalCategory: string;
  correctedCategory: string;
  sender: string;
  subject: string;
  timestamp: string;
}

export async function classifyEmail(email: EmailData, categories: string[]): Promise<string> {
  try {
    console.log('Classifying email:', email);
    
    // 1. Load user rules and corrections
    const rules = await loadUserRules();
    const corrections = await getUserCorrections(email.sender);
    
    // 2. Check user corrections first (highest priority)
    if (corrections.length > 0) {
      console.log('Found user correction:', corrections[0].correctedCategory);
      return corrections[0].correctedCategory;
    }
    
    // 3. Apply user-defined rules (sorted by priority)
    const sortedRules = rules.filter(r => r.active).sort((a, b) => b.priority - a.priority);
    for (const rule of sortedRules) {
      if (matchesRule(email, rule)) {
        console.log('Matched rule:', rule.name, '-> Category:', rule.category);
        return rule.category;
      }
    }
    
    // 4. Domain-based classification
    const domainCategory = await classifyByDomain(email.sender);
    if (domainCategory && categories.includes(domainCategory)) {
      console.log('Domain classification:', domainCategory);
      return domainCategory;
    }
    
    // 5. Keyword-based classification
    const keywordCategory = await classifyByKeywords(email.subject, email.snippet);
    if (keywordCategory && categories.includes(keywordCategory)) {
      console.log('Keyword classification:', keywordCategory);
      return keywordCategory;
    }
    
    return 'uncategorized';
  } catch (error) {
    console.error('Classification error:', error);
    return 'uncategorized';
  }
}

function matchesRule(email: EmailData, rule: ClassificationRule): boolean {
  return rule.conditions.every(condition => {
    let value = '';
    switch (condition.field) {
      case 'sender':
        value = email.sender;
        break;
      case 'subject':
        value = email.subject;
        break;
      case 'domain':
        value = email.sender.split('@')[1] || '';
        break;
      case 'keywords':
        value = `${email.subject} ${email.snippet}`;
        break;
    }
    
    if (!condition.caseSensitive) {
      value = value.toLowerCase();
      condition.value = condition.value.toLowerCase();
    }
    
    switch (condition.operator) {
      case 'contains':
        return value.includes(condition.value);
      case 'equals':
        return value === condition.value;
      case 'startsWith':
        return value.startsWith(condition.value);
      case 'endsWith':
        return value.endsWith(condition.value);
      case 'regex':
        try {
          const regex = new RegExp(condition.value, condition.caseSensitive ? 'g' : 'gi');
          return regex.test(value);
        } catch {
          return false;
        }
      default:
        return false;
    }
  });
}

// Load user-defined rules from storage
export async function loadUserRules(): Promise<ClassificationRule[]> {
  return new Promise((resolve) => {
    chrome.storage.sync.get(['classificationRules'], (result) => {
      resolve(result.classificationRules || []);
    });
  });
}

// Save user-defined rules to storage
export async function saveUserRules(rules: ClassificationRule[]): Promise<void> {
  return new Promise((resolve) => {
    chrome.storage.sync.set({ classificationRules: rules }, () => {
      resolve();
    });
  });
}

// Load user corrections from storage
export async function getUserCorrections(sender: string): Promise<UserCorrection[]> {
  return new Promise((resolve) => {
    chrome.storage.sync.get(['userCorrections'], (result) => {
      const corrections = result.userCorrections || [];
      resolve(corrections.filter((c: UserCorrection) => c.sender === sender));
    });
  });
}

// Save user correction
export async function saveUserCorrection(correction: UserCorrection): Promise<void> {
  return new Promise((resolve) => {
    chrome.storage.sync.get(['userCorrections'], (result) => {
      const corrections = result.userCorrections || [];
      corrections.push(correction);
      chrome.storage.sync.set({ userCorrections: corrections }, () => {
        resolve();
      });
    });
  });
}

// Import from domains and keywords
import { classifyByDomain } from './domains';
import { classifyByKeywords } from './keywords';