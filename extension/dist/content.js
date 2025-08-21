// lib/domains.ts
var DOMAIN_CATEGORIES = {
  "work": [
    "company.com",
    "corp.com",
    "ltd.com",
    "pvt.com",
    "inc.com",
    "tcs.com",
    "infosys.com",
    "wipro.com",
    "hcl.com",
    "tech.mahindra.com",
    "accenture.com",
    "cognizant.com",
    "capgemini.com",
    "mindtree.com",
    "office365.com",
    "sharepoint.com",
    "teams.microsoft.com"
  ],
  "social": [
    "facebook.com",
    "instagram.com",
    "twitter.com",
    "linkedin.com",
    "youtube.com",
    "whatsapp.com",
    "telegram.org",
    "discord.com",
    "snapchat.com",
    "tiktok.com",
    "pinterest.com",
    "reddit.com"
  ],
  "shopping": [
    "amazon.in",
    "amazon.com",
    "flipkart.com",
    "myntra.com",
    "ajio.com",
    "nykaa.com",
    "bigbasket.com",
    "grofers.com",
    "zomato.com",
    "swiggy.com",
    "paytmmall.com",
    "snapdeal.com",
    "shopclues.com",
    "ebay.in",
    "meesho.com",
    "udaan.com",
    "jiomart.com",
    "reliancedigital.in"
  ],
  "finance": [
    "sbi.co.in",
    "hdfcbank.com",
    "icicibank.com",
    "axisbank.com",
    "kotak.com",
    "yesbank.in",
    "rbl.co.in",
    "indusind.com",
    "paytm.com",
    "phonepe.com",
    "googlepay.com",
    "razorpay.com",
    "stripe.com",
    "paypal.com",
    "cred.club",
    "zerodha.com",
    "groww.in",
    "upstox.com",
    "angelbroking.com"
  ],
  "education": [
    "byju.com",
    "unacademy.com",
    "vedantu.com",
    "toppr.com",
    "coursera.org",
    "edx.org",
    "udemy.com",
    "khan.org",
    "nptel.ac.in",
    "swayam.gov.in",
    "iitk.ac.in",
    "iitb.ac.in",
    "iitd.ac.in",
    "iisc.ac.in",
    "du.ac.in",
    "jnu.ac.in"
  ],
  "government": [
    "gov.in",
    "nic.in",
    "mygov.in",
    "digitalindia.gov.in",
    "incometax.gov.in",
    "gst.gov.in",
    "epfindia.gov.in",
    "uidai.gov.in",
    "passport.gov.in",
    "rto.gov.in",
    "irctc.co.in",
    "indianrailways.gov.in"
  ],
  "travel": [
    "makemytrip.com",
    "cleartrip.com",
    "goibibo.com",
    "yatra.com",
    "booking.com",
    "agoda.com",
    "airbnb.co.in",
    "oyo.com",
    "redbus.in",
    "abhibus.com",
    "ticketgoose.com",
    "irctc.co.in",
    "airindia.in",
    "spicejet.com",
    "indigo.com"
  ],
  "entertainment": [
    "hotstar.com",
    "netflix.com",
    "primevideo.com",
    "zee5.com",
    "sonyliv.com",
    "voot.com",
    "altbalaji.com",
    "eros.com",
    "gaana.com",
    "spotify.com",
    "jiosaavn.com",
    "hungama.com",
    "bookmyshow.com",
    "paytm.com"
  ],
  "news": [
    "timesofindia.com",
    "hindustantimes.com",
    "indianexpress.com",
    "thehindu.com",
    "ndtv.com",
    "india.com",
    "zee.com",
    "aajtak.in",
    "abpnews.com",
    "news18.com",
    "cnnnews18.com",
    "moneycontrol.com",
    "livemint.com",
    "economictimes.com"
  ],
  "healthcare": [
    "practo.com",
    "lybrate.com",
    "doconline.com",
    "mfine.co",
    "apollo247.com",
    "netmeds.com",
    "pharmeasy.in",
    "1mg.com",
    "medlife.com",
    "who.int",
    "mohfw.gov.in",
    "aiims.edu"
  ],
  "notifications": [
    "github.com",
    "gitlab.com",
    "bitbucket.org",
    "sourceforge.net",
    "slack.com",
    "teams.microsoft.com",
    "zoom.us",
    "meet.google.com",
    "calendly.com",
    "doodle.com",
    "trello.com",
    "asana.com",
    "jira.atlassian.com",
    "confluence.atlassian.com"
  ]
};
async function classifyByDomain(sender) {
  const domain = sender.split("@")[1]?.toLowerCase();
  if (!domain) return null;
  for (const category in DOMAIN_CATEGORIES) {
    const domains = DOMAIN_CATEGORIES[category];
    for (let i = 0; i < domains.length; i++) {
      if (domain.indexOf(domains[i]) !== -1) {
        return category;
      }
    }
  }
  return null;
}

// lib/keywords.ts
var KEYWORD_PATTERNS = {
  "promotions": [
    "sale",
    "discount",
    "offer",
    "deal",
    "coupon",
    "cashback",
    "free shipping",
    "limited time",
    "exclusive",
    "special price",
    "flat",
    "upto",
    "minimum",
    "maximum",
    "extra",
    "bonus",
    "festival sale",
    "diwali offer",
    "holi sale",
    "independence day",
    "republic day",
    "karva chauth",
    "dussehra",
    "navratri"
  ],
  "work": [
    "meeting",
    "deadline",
    "project",
    "task",
    "urgent",
    "action required",
    "follow up",
    "review",
    "approval",
    "presentation",
    "conference call",
    "team",
    "client",
    "proposal",
    "budget",
    "quarterly",
    "annual",
    "performance",
    "appraisal",
    "increment",
    "promotion",
    "transfer"
  ],
  "personal": [
    "birthday",
    "anniversary",
    "family",
    "vacation",
    "holiday",
    "dinner",
    "lunch",
    "weekend",
    "party",
    "celebration",
    "wedding",
    "engagement",
    "baby shower",
    "house warming",
    "raksha bandhan",
    "karva chauth",
    "valentine",
    "mothers day"
  ],
  "finance": [
    "payment",
    "invoice",
    "receipt",
    "statement",
    "balance",
    "transaction",
    "credit",
    "debit",
    "emi",
    "loan",
    "interest",
    "tax",
    "gst",
    "tds",
    "itr",
    "pan",
    "aadhar",
    "kyc",
    "mutual fund",
    "sip",
    "insurance",
    "policy",
    "claim"
  ],
  "bills": [
    "electricity bill",
    "mobile bill",
    "broadband bill",
    "gas bill",
    "water bill",
    "maintenance",
    "society",
    "rent",
    "lease",
    "recharge",
    "top up",
    "renewal",
    "subscription",
    "due date",
    "overdue",
    "late payment",
    "penalty",
    "disconnection"
  ],
  "travel": [
    "booking confirmation",
    "ticket",
    "itinerary",
    "flight",
    "train",
    "hotel",
    "cab",
    "taxi",
    "bus",
    "check-in",
    "boarding pass",
    "cancellation",
    "refund",
    "rescheduling",
    "upgrade",
    "pnr",
    "seat selection",
    "baggage",
    "visa",
    "passport"
  ],
  "education": [
    "admission",
    "enrollment",
    "course",
    "class",
    "lecture",
    "exam",
    "result",
    "grade",
    "certificate",
    "degree",
    "scholarship",
    "fee",
    "hostel",
    "library",
    "assignment",
    "project submission",
    "internship",
    "placement"
  ],
  "healthcare": [
    "appointment",
    "doctor",
    "hospital",
    "clinic",
    "prescription",
    "medicine",
    "pharmacy",
    "test report",
    "diagnosis",
    "vaccination",
    "health checkup",
    "insurance claim",
    "medical",
    "surgery",
    "treatment",
    "therapy"
  ],
  "security": [
    "otp",
    "verification code",
    "login attempt",
    "password reset",
    "security alert",
    "suspicious activity",
    "account locked",
    "two factor",
    "2fa",
    "authentication",
    "verification",
    "confirm",
    "activate",
    "deactivate",
    "unauthorized"
  ],
  "spam": [
    "congratulations",
    "winner",
    "lottery",
    "prize",
    "claim now",
    "urgent action",
    "verify immediately",
    "suspended account",
    "click here",
    "download now",
    "free money",
    "get rich",
    "miracle",
    "amazing offer",
    "guaranteed",
    "risk free"
  ]
};
async function classifyByKeywords(subject, snippet) {
  const text = `${subject} ${snippet}`.toLowerCase();
  let bestMatch = { category: "", score: 0 };
  for (const category in KEYWORD_PATTERNS) {
    const keywords = KEYWORD_PATTERNS[category];
    let score = 0;
    for (let i = 0; i < keywords.length; i++) {
      const keyword = keywords[i];
      if (text.indexOf(keyword.toLowerCase()) !== -1) {
        score += keyword.split(" ").length;
      }
    }
    if (score > bestMatch.score) {
      bestMatch = { category, score };
    }
  }
  return bestMatch.score > 0 ? bestMatch.category : null;
}

// lib/classifier.ts
async function classifyEmail(email, categories) {
  try {
    console.log("Classifying email:", email);
    const rules = await loadUserRules();
    const corrections = await getUserCorrections(email.sender);
    if (corrections.length > 0) {
      console.log("Found user correction:", corrections[0].correctedCategory);
      return corrections[0].correctedCategory;
    }
    const sortedRules = rules.filter((r) => r.active).sort((a, b) => b.priority - a.priority);
    for (const rule of sortedRules) {
      if (matchesRule(email, rule)) {
        console.log("Matched rule:", rule.name, "-> Category:", rule.category);
        return rule.category;
      }
    }
    const domainCategory = await classifyByDomain(email.sender);
    if (domainCategory && categories.includes(domainCategory)) {
      console.log("Domain classification:", domainCategory);
      return domainCategory;
    }
    const keywordCategory = await classifyByKeywords(email.subject, email.snippet);
    if (keywordCategory && categories.includes(keywordCategory)) {
      console.log("Keyword classification:", keywordCategory);
      return keywordCategory;
    }
    return "uncategorized";
  } catch (error) {
    console.error("Classification error:", error);
    return "uncategorized";
  }
}
function matchesRule(email, rule) {
  return rule.conditions.every((condition) => {
    let value = "";
    switch (condition.field) {
      case "sender":
        value = email.sender;
        break;
      case "subject":
        value = email.subject;
        break;
      case "domain":
        value = email.sender.split("@")[1] || "";
        break;
      case "keywords":
        value = `${email.subject} ${email.snippet}`;
        break;
    }
    if (!condition.caseSensitive) {
      value = value.toLowerCase();
      condition.value = condition.value.toLowerCase();
    }
    switch (condition.operator) {
      case "contains":
        return value.includes(condition.value);
      case "equals":
        return value === condition.value;
      case "startsWith":
        return value.startsWith(condition.value);
      case "endsWith":
        return value.endsWith(condition.value);
      case "regex":
        try {
          const regex = new RegExp(condition.value, condition.caseSensitive ? "g" : "gi");
          return regex.test(value);
        } catch {
          return false;
        }
      default:
        return false;
    }
  });
}
async function loadUserRules() {
  return new Promise((resolve) => {
    chrome.storage.sync.get(["classificationRules"], (result) => {
      resolve(result.classificationRules || []);
    });
  });
}
async function getUserCorrections(sender) {
  return new Promise((resolve) => {
    chrome.storage.sync.get(["userCorrections"], (result) => {
      const corrections = result.userCorrections || [];
      resolve(corrections.filter((c) => c.sender === sender));
    });
  });
}
async function saveUserCorrection(correction) {
  return new Promise((resolve) => {
    chrome.storage.sync.get(["userCorrections"], (result) => {
      const corrections = result.userCorrections || [];
      corrections.push(correction);
      chrome.storage.sync.set({ userCorrections: corrections }, () => {
        resolve();
      });
    });
  });
}

// lib/db.ts
var DB_NAME = "email_agent_db";
var DB_VERSION = 1;
var dbPromise = null;
function openDB() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = (event) => {
      const db = request.result;
      if (!db.objectStoreNames.contains("senders")) {
        db.createObjectStore("senders", { keyPath: "email" });
      }
      if (!db.objectStoreNames.contains("history")) {
        db.createObjectStore("history", { keyPath: "id", autoIncrement: true });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  return dbPromise;
}
async function getSender(email) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction("senders", "readonly");
    const store = tx.objectStore("senders");
    const req = store.get(email);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
async function upsertSender(sender) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction("senders", "readwrite");
    const store = tx.objectStore("senders");
    const req = store.put(sender);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}
async function logHistory(entry) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction("history", "readwrite");
    const store = tx.objectStore("history");
    const req = store.add(entry);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}
async function clearData() {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(["senders", "history"], "readwrite");
    const senderStore = tx.objectStore("senders");
    const historyStore = tx.objectStore("history");
    const req1 = senderStore.clear();
    const req2 = historyStore.clear();
    req1.onsuccess = () => {
      req2.onsuccess = () => resolve();
    };
    req1.onerror = () => reject(req1.error);
    req2.onerror = () => reject(req2.error);
  });
}

// lib/local-storage.ts
function loadTags() {
  return new Promise((resolve) => {
    chrome.storage.sync.get(["tags"], (result) => {
      resolve(result.tags || []);
    });
  });
}

// content.ts
function injectTag(row, tag) {
  const subjectEl = row.querySelector("span.bog");
  if (!subjectEl) return;
  if (subjectEl.querySelector(".ai-tag")) return;
  const tagEl = document.createElement("span");
  tagEl.className = "ai-tag";
  tagEl.innerHTML = `
    <span class="tag-text">[${tag}]</span>
    <button class="correct-btn" title="Correct classification" style="margin-left: 4px; background: none; border: none; color: #666; cursor: pointer; font-size: 12px;">\u270E</button>
  `;
  tagEl.style.fontWeight = "bold";
  tagEl.style.color = "blue";
  tagEl.style.marginRight = "8px";
  const correctBtn = tagEl.querySelector(".correct-btn");
  correctBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    showCorrectionDialog(row, tag);
  });
  subjectEl.insertBefore(tagEl, subjectEl.firstChild);
}
function showCorrectionDialog(row, currentTag) {
  const senderEl = row.querySelector("span.yP, span.zF");
  const subjectEl = row.querySelector("span.bog");
  if (!senderEl || !subjectEl) return;
  const sender = senderEl.getAttribute("email") || senderEl.getAttribute("data-hovercard-id") || senderEl.title || senderEl.innerText;
  const subject = subjectEl.innerText.replace(/^\[.*?\]\s*/, "");
  loadTags().then((categories) => {
    const dialog = document.createElement("div");
    dialog.style.cssText = `
      position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%);
      background: white; border: 1px solid #ccc; border-radius: 8px; padding: 20px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.3); z-index: 10000; min-width: 300px;
    `;
    dialog.innerHTML = `
      <h3 style="margin: 0 0 15px 0;">Correct Classification</h3>
      <p style="margin: 0 0 10px 0; font-size: 14px; color: #666;">Current: <strong>${currentTag}</strong></p>
      <select id="newCategory" style="width: 100%; padding: 8px; margin: 0 0 15px 0; border: 1px solid #ddd; border-radius: 4px;">
        ${categories.map((cat) => `<option value="${cat}" ${cat === currentTag ? "selected" : ""}>${cat}</option>`).join("")}
      </select>
      <div style="text-align: right;">
        <button id="cancelCorrection" style="margin-right: 10px; padding: 8px 16px; background: #f5f5f5; border: 1px solid #ddd; border-radius: 4px; cursor: pointer;">Cancel</button>
        <button id="saveCorrection" style="padding: 8px 16px; background: #2563eb; color: white; border: none; border-radius: 4px; cursor: pointer;">Save</button>
      </div>
    `;
    document.body.appendChild(dialog);
    dialog.querySelector("#cancelCorrection")?.addEventListener("click", () => {
      document.body.removeChild(dialog);
    });
    dialog.querySelector("#saveCorrection")?.addEventListener("click", async () => {
      const newCategory = dialog.querySelector("#newCategory").value;
      if (newCategory !== currentTag) {
        await saveUserCorrection({
          originalCategory: currentTag,
          correctedCategory: newCategory,
          sender: sender || "",
          subject,
          timestamp: (/* @__PURE__ */ new Date()).toISOString()
        });
        const tagEl = row.querySelector(".ai-tag .tag-text");
        if (tagEl) {
          tagEl.textContent = `[${newCategory}]`;
        }
        if (sender) {
          await upsertSender({
            email: sender,
            name: senderEl.innerText,
            category: newCategory,
            label: newCategory,
            last_seen: (/* @__PURE__ */ new Date()).toISOString()
          });
        }
      }
      document.body.removeChild(dialog);
    });
  });
}
async function runTriage() {
  console.log("Running rule-based triage...");
  if (document.querySelector(".ai-tag") && !agentActive) return;
  const userCategories = await loadTags();
  if (userCategories.length === 0) {
    console.log("No categories defined. Please add categories in settings.");
    return;
  }
  const rows = document.querySelectorAll("tr.zA");
  for (let row of Array.from(rows)) {
    const subjectEl = row.querySelector("span.bog");
    if (!subjectEl) continue;
    if (subjectEl.querySelector(".ai-tag")) continue;
    let senderEmail = null;
    const senderEl = row.querySelector("span.yP, span.zF");
    let senderName = null;
    if (senderEl) {
      senderEmail = senderEl.getAttribute("email") || senderEl.getAttribute("data-hovercard-id") || senderEl.title || senderEl.innerText;
      senderName = senderEl.innerText;
    }
    const subject = subjectEl.innerText;
    let snippet = null;
    const snippetEl = row.querySelector("span.a4W, span.y2");
    if (snippetEl) {
      snippet = snippetEl.innerText;
    }
    console.log("Inbox item: ", { subject, senderEmail, senderName, snippet });
    let classification = null;
    if (senderEmail) {
      const cached = await getSender(senderEmail);
      if (cached && cached.label) {
        classification = cached.label;
      }
    }
    if (!classification && agentActive) {
      classification = await classifyEmail(
        {
          sender: senderEmail || "",
          subject,
          snippet: snippet || ""
        },
        userCategories
      );
      console.log("Rule-based classification:", classification);
      if (senderEmail && classification !== "uncategorized") {
        await upsertSender({
          email: senderEmail,
          name: senderName || "",
          category: classification,
          label: classification,
          last_seen: (/* @__PURE__ */ new Date()).toISOString()
        });
      }
      await logHistory({
        sender_email: senderEmail || "",
        subject,
        snippet: snippet || "",
        category: classification || "uncategorized",
        label: classification || "uncategorized",
        classified_at: (/* @__PURE__ */ new Date()).toISOString()
      });
    }
    if (classification && classification !== "uncategorized") {
      injectTag(row, classification);
    }
  }
}
function observeInboxChanges() {
  const inboxContainer = document.querySelector('div[role="main"]');
  if (!inboxContainer) return;
  let timeout = null;
  const observer = new MutationObserver(() => {
    if (timeout) window.clearTimeout(timeout);
    timeout = window.setTimeout(() => {
      if (agentActive) runTriage();
    }, 1e3);
  });
  observer.observe(inboxContainer, {
    childList: true,
    subtree: true
  });
}
async function clearDatabase() {
  console.log("Clearing all data...");
  await clearData();
  chrome.storage.sync.remove(["userCorrections", "classificationRules"]);
  document.querySelectorAll(".ai-tag").forEach((tag) => tag.remove());
  console.log("All data cleared.");
}
var agentActive = false;
setTimeout(() => {
  if (agentActive) {
    runTriage();
  }
  observeInboxChanges();
}, 4e3);
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  console.log("Received message:", message);
  if (message.action === "runTriage") {
    if (agentActive) runTriage();
  } else if (message.action === "clearDatabase" || message.action === "clearData") {
    clearDatabase();
  } else if (message.action === "activateAgent") {
    agentActive = true;
    console.log("Agent activated");
    runTriage();
  } else if (message.action === "deactivateAgent") {
    agentActive = false;
    console.log("Agent deactivated");
    document.querySelectorAll(".ai-tag").forEach((tag) => tag.remove());
  }
});
