/// <reference types="chrome" />

import { 
  ClassificationRule, 
  loadUserRules, 
  saveUserRules
} from './lib/classifier';
import { DOMAIN_CATEGORIES } from './lib/domains';
import { KEYWORD_PATTERNS } from './lib/keywords';

// Utility functions for storage
function saveTags(tags: string[]): void {
  chrome.storage.sync.set({ tags });
}

function loadTags(): Promise<string[]> {
  return new Promise((resolve) => {
    chrome.storage.sync.get(['tags'], (result) => {
      resolve(result.tags || []);
    });
  });
}

// UI Elements
const onboarding = document.getElementById('onboarding') as HTMLDivElement;
const mainUI = document.getElementById('mainUI') as HTMLDivElement;
const getStartedBtn = document.getElementById('getStartedBtn') as HTMLButtonElement;
const activateAgentBtn = document.getElementById('activateAgentBtn') as HTMLButtonElement;
const deactivateAgentBtn = document.getElementById('deactivateAgentBtn') as HTMLButtonElement;
const addCategoryBtn = document.getElementById('addCategoryBtn') as HTMLButtonElement;
const categoryInput = document.getElementById('categoryInput') as HTMLInputElement;
const categoryList = document.getElementById('categoryList') as HTMLUListElement;
const clearDatabaseBtn = document.getElementById('clearDatabaseBtn') as HTMLButtonElement;

// Rule management elements
const addRuleBtn = document.getElementById('addRuleBtn') as HTMLButtonElement;
const ruleField = document.getElementById('ruleField') as HTMLSelectElement;
const ruleOperator = document.getElementById('ruleOperator') as HTMLSelectElement;
const ruleValue = document.getElementById('ruleValue') as HTMLInputElement;
const ruleCategory = document.getElementById('ruleCategory') as HTMLSelectElement;
const ruleCaseSensitive = document.getElementById('ruleCaseSensitive') as HTMLInputElement;
const rulesList = document.getElementById('rulesList') as HTMLDivElement;
const importRulesBtn = document.getElementById('importRulesBtn') as HTMLButtonElement;

// Tab elements
const navTabs = document.querySelectorAll('.nav-tab');
const tabContents = document.querySelectorAll('.tab-content');

// Statistics elements
const totalClassified = document.getElementById('totalClassified') as HTMLDivElement;
const totalRules = document.getElementById('totalRules') as HTMLDivElement;

// Delete rule function - moved to top for availability
async function deleteRule(ruleId: string) {
  const rules = await loadUserRules();
  const updatedRules = rules.filter(r => r.id !== ruleId);
  await saveUserRules(updatedRules);
  await renderRulesList();
  await updateStatistics();
}

// Show onboarding (no API key needed now)
window.onload = async () => {
  const tags = await loadTags();
  if (tags.length === 0) {
    onboarding.style.display = 'block';
    mainUI.style.display = 'none';
  } else {
    onboarding.style.display = 'none';
    mainUI.style.display = 'block';
    await initializeUI();
  }
};

// Get started (skip API key)
getStartedBtn?.addEventListener('click', () => {
  onboarding.style.display = 'none';
  mainUI.style.display = 'block';
  initializeUI();
});

// Initialize UI
async function initializeUI() {
  await renderTagList();
  await renderRulesList();
  await updateRuleCategoryOptions();
  await updateStatistics();
}

// Tab switching
navTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const targetTab = tab.getAttribute('data-tab');
    
    // Update tab states
    navTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    
    // Update content visibility
    tabContents.forEach(content => {
      content.classList.remove('active');
      if (content.id === `${targetTab}Tab`) {
        content.classList.add('active');
      }
    });
  });
});

// Agent activation/deactivation
activateAgentBtn?.addEventListener('click', () => {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs[0].id && tabs[0].url?.includes("mail.google.com")) {
      chrome.tabs.sendMessage(tabs[0].id, { action: 'activateAgent' });
    } else {
      alert("Please select the Gmail tab.");
    }
  });
});

deactivateAgentBtn?.addEventListener('click', () => {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs[0].id && tabs[0].url?.includes("mail.google.com")) {
      chrome.tabs.sendMessage(tabs[0].id, { action: 'deactivateAgent' });
    } else {
      alert("Please select the Gmail tab.");
    }
  });
});

// Category management
addCategoryBtn?.addEventListener('click', async () => {
  const newTag = categoryInput.value.trim();
  if (newTag) {
    const tags = await loadTags();
    if (!tags.includes(newTag)) {
      const updated = [...tags, newTag];
      saveTags(updated);
      await renderTagList();
      await updateRuleCategoryOptions();
    }
    categoryInput.value = '';
  }
});

// Rule management
addRuleBtn?.addEventListener('click', async () => {
  const field = ruleField.value as 'sender' | 'subject' | 'domain' | 'keywords';
  const operator = ruleOperator.value as 'contains' | 'equals' | 'startsWith' | 'endsWith';
  const value = ruleValue.value.trim();
  const category = ruleCategory.value;
  const caseSensitive = ruleCaseSensitive.checked;
  
  if (!value || !category) {
    alert('Please fill all fields');
    return;
  }
  
  const newRule: ClassificationRule = {
    id: Date.now().toString(),
    name: `${field} ${operator} "${value}"`,
    category,
    conditions: [{
      field,
      operator,
      value,
      caseSensitive
    }],
    priority: 1,
    active: true,
    createdAt: new Date().toISOString()
  };
  
  const rules = await loadUserRules();
  rules.push(newRule);
  await saveUserRules(rules);
  await renderRulesList();
  await updateStatistics();
  
  // Clear form
  ruleValue.value = '';
  ruleCaseSensitive.checked = false;
});

// Import default rules
importRulesBtn?.addEventListener('click', async () => {
  const categories = await loadTags();
  const defaultRules = generateDefaultRules(categories);
  
  const rules = await loadUserRules();
  const updatedRules = [...rules, ...defaultRules];
  await saveUserRules(updatedRules);
  await renderRulesList();
  await updateStatistics();
  
  alert(`Imported ${defaultRules.length} default rules!`);
});

// Clear database
clearDatabaseBtn?.addEventListener('click', () => {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs[0].id && tabs[0].url?.includes("mail.google.com")) {
      chrome.tabs.sendMessage(tabs[0].id, { action: 'clearDatabase' });
      alert("Database clear requested. Please refresh Gmail.");
    } else {
      alert("Please select the Gmail tab.");
    }
  });
});

// Render functions
async function renderTagList() {
  const tags = await loadTags();
  categoryList.innerHTML = '';
  tags.forEach((tag, idx) => {
    const li = document.createElement('li');
    li.textContent = tag;
    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'Remove';
    removeBtn.className = "danger-btn ml-2";
    removeBtn.onclick = async () => {
      tags.splice(idx, 1);
      saveTags(tags);
      await renderTagList();
      await updateRuleCategoryOptions();
    };
    li.appendChild(removeBtn);
    categoryList.appendChild(li);
  });
}

async function renderRulesList() {
  const rules = await loadUserRules();
  rulesList.innerHTML = '';
  
  rules.forEach(rule => {
    const ruleDiv = document.createElement('div');
    ruleDiv.className = 'rule-item';
    
    const conditionsText = rule.conditions.map(c => 
      `${c.field} ${c.operator} "${c.value}"`
    ).join(' AND ');
    
    ruleDiv.innerHTML = `
      <div>
        <strong>${rule.category}</strong><br>
        <span class="rule-conditions">${conditionsText}</span>
      </div>
      <div>
        <button class="danger-btn delete-rule-btn" data-rule-id="${rule.id}">Delete</button>
      </div>
    `;
    
    // Add event listener directly to the delete button
    const deleteBtn = ruleDiv.querySelector('.delete-rule-btn');
    deleteBtn?.addEventListener('click', (e) => {
      e.preventDefault();
      deleteRule(rule.id);
    });
    
    rulesList.appendChild(ruleDiv);
  });
}

async function updateRuleCategoryOptions() {
  const tags = await loadTags();
  ruleCategory.innerHTML = '<option value="">Select category...</option>';
  tags.forEach(tag => {
    const option = document.createElement('option');
    option.value = tag;
    option.textContent = tag;
    ruleCategory.appendChild(option);
  });
}

async function updateStatistics() {
  const rules = await loadUserRules();
  totalRules.textContent = rules.filter(r => r.active).length.toString();
  
  // Get classification count from storage
  chrome.storage.sync.get(['classificationStats'], (result) => {
    const stats = result.classificationStats || { totalClassified: 0 };
    totalClassified.textContent = stats.totalClassified.toString();
  });
}

// Generate default rules based on categories
function generateDefaultRules(categories: string[]): ClassificationRule[] {
  const rules: ClassificationRule[] = [];
  let ruleId = Date.now();
  
  categories.forEach(category => {
    // Domain-based rules
    const domains = DOMAIN_CATEGORIES[category] || [];
    domains.slice(0, 3).forEach(domain => { // Limit to 3 domains per category
      rules.push({
        id: (ruleId++).toString(),
        name: `${category} - Domain: ${domain}`,
        category,
        conditions: [{
          field: 'domain',
          operator: 'contains',
          value: domain,
          caseSensitive: false
        }],
        priority: 2,
        active: true,
        createdAt: new Date().toISOString()
      });
    });
    
    // Keyword-based rules
    const keywords = KEYWORD_PATTERNS[category] || [];
    keywords.slice(0, 5).forEach(keyword => { // Limit to 5 keywords per category
      rules.push({
        id: (ruleId++).toString(),
        name: `${category} - Keyword: ${keyword}`,
        category,
        conditions: [{
          field: 'keywords',
          operator: 'contains',
          value: keyword,
          caseSensitive: false
        }],
        priority: 1,
        active: true,
        createdAt: new Date().toISOString()
      });
    });
  });
  
  return rules;
}