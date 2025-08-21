import { classifyEmail, saveUserCorrection } from './lib/classifier';
import { upsertSender, logHistory, getSender, clearData } from './lib/db';

// Add loadTags function here since it's a simple Chrome storage utility
async function loadTags(): Promise<string[]> {
  return new Promise((resolve) => {
    chrome.storage.sync.get(['tags'], (result) => {
      resolve(result.tags || []);
    });
  });
}

function injectTag(row: HTMLElement, tag: string): void {
  const subjectEl = row.querySelector("span.bog") as HTMLElement;
  if (!subjectEl) return;
  // Prevent duplicate tags
  if (subjectEl.querySelector(".ai-tag")) return;
  
  const tagEl = document.createElement("span");
  tagEl.className = "ai-tag";
  tagEl.innerHTML = `
    <span class="tag-text">[${tag}]</span>
    <button class="correct-btn" title="Correct classification" style="margin-left: 4px; background: none; border: none; color: #666; cursor: pointer; font-size: 12px;">✎</button>
  `;
  tagEl.style.fontWeight = "bold";
  tagEl.style.color = "blue";
  tagEl.style.marginRight = "8px";
  
  // Add correction handler
  const correctBtn = tagEl.querySelector('.correct-btn');
  correctBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    showCorrectionDialog(row, tag);
  });
  
  subjectEl.insertBefore(tagEl, subjectEl.firstChild);
}

function showCorrectionDialog(row: HTMLElement, currentTag: string): void {
  const senderEl = row.querySelector("span.yP, span.zF");
  const subjectEl = row.querySelector("span.bog");
  
  if (!senderEl || !subjectEl) return;
  
  const sender = senderEl.getAttribute("email") || senderEl.getAttribute("data-hovercard-id") || (senderEl as HTMLElement).title || (senderEl as HTMLElement).innerText;
  const subject = (subjectEl as HTMLElement).innerText.replace(/^\[.*?\]\s*/, ''); // Remove existing tag
  
  loadTags().then(categories => {
    const dialog = document.createElement('div');
    dialog.style.cssText = `
      position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%);
      background: white; border: 1px solid #ccc; border-radius: 8px; padding: 20px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.3); z-index: 10000; min-width: 300px;
    `;
    
    dialog.innerHTML = `
      <h3 style="margin: 0 0 15px 0;">Correct Classification</h3>
      <p style="margin: 0 0 10px 0; font-size: 14px; color: #666;">Current: <strong>${currentTag}</strong></p>
      <select id="newCategory" style="width: 100%; padding: 8px; margin: 0 0 15px 0; border: 1px solid #ddd; border-radius: 4px;">
        ${categories.map(cat => `<option value="${cat}" ${cat === currentTag ? 'selected' : ''}>${cat}</option>`).join('')}
      </select>
      <div style="text-align: right;">
        <button id="cancelCorrection" style="margin-right: 10px; padding: 8px 16px; background: #f5f5f5; border: 1px solid #ddd; border-radius: 4px; cursor: pointer;">Cancel</button>
        <button id="saveCorrection" style="padding: 8px 16px; background: #2563eb; color: white; border: none; border-radius: 4px; cursor: pointer;">Save</button>
      </div>
    `;
    
    document.body.appendChild(dialog);
    
    dialog.querySelector('#cancelCorrection')?.addEventListener('click', () => {
      document.body.removeChild(dialog);
    });
    
    dialog.querySelector('#saveCorrection')?.addEventListener('click', async () => {
      const newCategory = (dialog.querySelector('#newCategory') as HTMLSelectElement).value;
      
      if (newCategory !== currentTag) {
        // Save correction
        await saveUserCorrection({
          originalCategory: currentTag,
          correctedCategory: newCategory,
          sender: sender || '',
          subject: subject,
          timestamp: new Date().toISOString()
        });
        
        // Update tag visually
        const tagEl = row.querySelector('.ai-tag .tag-text');
        if (tagEl) {
          tagEl.textContent = `[${newCategory}]`;
        }
        
        // Update database
        if (sender) {
          await upsertSender({
            email: sender,
            name: (senderEl as HTMLElement).innerText,
            category: newCategory,
            label: newCategory,
            last_seen: new Date().toISOString()
          });
        }
      }
      
      document.body.removeChild(dialog);
    });
  });
}

async function runTriage(): Promise<void> {
  console.log("Running rule-based triage...");
  // Skip if we've already processed this page
  if (document.querySelector('.ai-tag') && !agentActive) return;

  const userCategories = await loadTags();
  if (userCategories.length === 0) {
    console.log("No categories defined. Please add categories in settings.");
    return;
  }

  const rows = document.querySelectorAll("tr.zA");

  for (let row of Array.from(rows)) {
    const subjectEl = row.querySelector("span.bog");
    if (!subjectEl) continue;

    // Skip if already processed
    if (subjectEl.querySelector(".ai-tag")) continue;

    // Try to get sender's email address
    let senderEmail: string | null = null;
    const senderEl = row.querySelector("span.yP, span.zF");
    let senderName: string | null = null;
    if (senderEl) {
      senderEmail = senderEl.getAttribute("email") || senderEl.getAttribute("data-hovercard-id") || (senderEl as HTMLElement).title || (senderEl as HTMLElement).innerText;
      senderName = (senderEl as HTMLElement).innerText;
    }

    const subject = (subjectEl as HTMLElement).innerText;

    // Get snippet/preview
    let snippet: string | null = null;
    const snippetEl = row.querySelector("span.a4W, span.y2");
    if (snippetEl) {
      snippet = (snippetEl as HTMLElement).innerText;
    }

    console.log("Inbox item: ", { subject, senderEmail, senderName, snippet });

    // Try to load cached classification from DB
    let classification: string | null = null;
    if (senderEmail) {
      const cached = await getSender(senderEmail);
      if (cached && cached.label) {
        classification = cached.label;
      }
    }

    // If not cached and agent is active, classify using rules
    if (!classification && agentActive) {
      classification = await classifyEmail(
        {
          sender: senderEmail || '',
          subject: subject,
          snippet: snippet || ''
        },
        userCategories
      );
      
      console.log("Rule-based classification:", classification);
      
      if (senderEmail && classification !== 'uncategorized') {
        await upsertSender({
          email: senderEmail,
          name: senderName || '',
          category: classification,
          label: classification,
          last_seen: new Date().toISOString()
        });
      }
      
      await logHistory({
        sender_email: senderEmail || '',
        subject,
        snippet: snippet || '',
        category: classification || 'uncategorized',
        label: classification || 'uncategorized',
        classified_at: new Date().toISOString()
      });
    }

    // Inject tag if classification exists and not uncategorized
    if (classification && classification !== 'uncategorized') {
      injectTag(row as HTMLElement, classification);
    }
  }
}

function observeInboxChanges() {
  const inboxContainer = document.querySelector('div[role="main"]');
  if (!inboxContainer) return;
  let timeout: number | null = null;
  const observer = new MutationObserver(() => {
    // Debounce rapid changes
    if (timeout) window.clearTimeout(timeout);
    timeout = window.setTimeout(() => {
      if (agentActive) runTriage();
    }, 1000);
  });
  observer.observe(inboxContainer, {
    childList: true,
    subtree: true
  });
}

async function clearDatabase() {
  console.log('Clearing all data...');
  await clearData();
  
  // Clear corrections and rules too
  chrome.storage.sync.remove(['userCorrections', 'classificationRules']);
  
  // Remove all tags from DOM
  document.querySelectorAll('.ai-tag').forEach(tag => tag.remove());
  
  console.log('All data cleared.');
}

let agentActive = false;

// Run once after Gmail loads
setTimeout(() => {
  if (agentActive) {
    runTriage();
  }
  observeInboxChanges();
}, 4000);

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  console.log("Received message:", message);
  
  if (message.action === 'runTriage') {
    if (agentActive) runTriage();
  } else if (message.action === 'clearDatabase' || message.action === 'clearData') {
    clearDatabase();
  } else if (message.action === 'activateAgent') {
    agentActive = true;
    console.log('Agent activated');
    runTriage();
  } else if (message.action === 'deactivateAgent') {
    agentActive = false;
    console.log('Agent deactivated');
    document.querySelectorAll('.ai-tag').forEach(tag => tag.remove());
  }
});