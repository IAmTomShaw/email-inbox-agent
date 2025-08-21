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
    field: 'sender' | 'subject' | 'domain' | 'keywords' | 'snippet';
    operator: 'contains' | 'equals' | 'startsWith' | 'endsWith' | 'regex' | 'any';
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

    // Save rules to storage
    export function saveRules(rules: ClassificationRule[]): void {
    chrome.storage.sync.set({ classificationRules: rules });
    }

    // Load rules from storage
    export function loadRules(): Promise<ClassificationRule[]> {
    return new Promise((resolve) => {
        chrome.storage.sync.get(['classificationRules'], (result) => {
        resolve(result.classificationRules || []);
        });
    });
    }

    // Save user corrections
    export function saveCorrections(corrections: UserCorrection[]): void {
    chrome.storage.sync.set({ userCorrections: corrections });
    }

    // Load user corrections
    export function loadCorrections(): Promise<UserCorrection[]> {
    return new Promise((resolve) => {
        chrome.storage.sync.get(['userCorrections'], (result) => {
        resolve(result.userCorrections || []);
        });
    });
    }

    // Check if email matches a rule
    export function matchesRule(email: EmailData, rule: ClassificationRule): boolean {
    if (!rule.active) return false;
    
    return rule.conditions.every(condition => {
        let fieldValue = '';
        
        switch (condition.field) {
        case 'sender':
            fieldValue = email.sender || '';
            break;
        case 'subject':
            fieldValue = email.subject || '';
            break;
        case 'domain':
            fieldValue = extractDomain(email.sender || '');
            break;
        case 'keywords':
            fieldValue = `${email.subject} ${email.snippet}`.toLowerCase();
            break;
        case 'snippet':
            fieldValue = email.snippet || '';
            break;
        }
        
        if (!condition.caseSensitive) {
        fieldValue = fieldValue.toLowerCase();
        }
        
        const testValue = condition.caseSensitive ? condition.value : condition.value.toLowerCase();
        
        switch (condition.operator) {
        case 'contains':
            return fieldValue.includes(testValue);
        case 'equals':
            return fieldValue === testValue;
        case 'startsWith':
            return fieldValue.startsWith(testValue);
        case 'endsWith':
            return fieldValue.endsWith(testValue);
        case 'regex':
            try {
            return new RegExp(testValue, condition.caseSensitive ? '' : 'i').test(fieldValue);
            } catch {
            return false;
            }
        case 'any':
            return testValue.split(',').some(val => fieldValue.includes(val.trim()));
        default:
            return false;
        }
    });
    }

    export interface EmailData {
    sender: string | null;
    subject: string;
    snippet: string | null;
    }

    function extractDomain(email: string): string {
    const match = email.match(/@([^>]+)/);
    return match ? match[1].toLowerCase() : '';
    }