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

// lib/classifier.ts
async function loadUserRules() {
  return new Promise((resolve) => {
    chrome.storage.sync.get(["classificationRules"], (result) => {
      resolve(result.classificationRules || []);
    });
  });
}
async function saveUserRules(rules) {
  return new Promise((resolve) => {
    chrome.storage.sync.set({ classificationRules: rules }, () => {
      resolve();
    });
  });
}

// settings.ts
function saveTags(tags) {
  chrome.storage.sync.set({ tags });
}
function loadTags() {
  return new Promise((resolve) => {
    chrome.storage.sync.get(["tags"], (result) => {
      resolve(result.tags || []);
    });
  });
}
var onboarding = document.getElementById("onboarding");
var mainUI = document.getElementById("mainUI");
var getStartedBtn = document.getElementById("getStartedBtn");
var activateAgentBtn = document.getElementById("activateAgentBtn");
var deactivateAgentBtn = document.getElementById("deactivateAgentBtn");
var addCategoryBtn = document.getElementById("addCategoryBtn");
var categoryInput = document.getElementById("categoryInput");
var categoryList = document.getElementById("categoryList");
var clearDatabaseBtn = document.getElementById("clearDatabaseBtn");
var addRuleBtn = document.getElementById("addRuleBtn");
var ruleField = document.getElementById("ruleField");
var ruleOperator = document.getElementById("ruleOperator");
var ruleValue = document.getElementById("ruleValue");
var ruleCategory = document.getElementById("ruleCategory");
var ruleCaseSensitive = document.getElementById("ruleCaseSensitive");
var rulesList = document.getElementById("rulesList");
var importRulesBtn = document.getElementById("importRulesBtn");
var navTabs = document.querySelectorAll(".nav-tab");
var tabContents = document.querySelectorAll(".tab-content");
var totalClassified = document.getElementById("totalClassified");
var totalRules = document.getElementById("totalRules");
async function deleteRule(ruleId) {
  const rules = await loadUserRules();
  const updatedRules = rules.filter((r) => r.id !== ruleId);
  await saveUserRules(updatedRules);
  await renderRulesList();
  await updateStatistics();
}
window.onload = async () => {
  const tags = await loadTags();
  if (tags.length === 0) {
    onboarding.style.display = "block";
    mainUI.style.display = "none";
  } else {
    onboarding.style.display = "none";
    mainUI.style.display = "block";
    await initializeUI();
  }
};
getStartedBtn?.addEventListener("click", () => {
  onboarding.style.display = "none";
  mainUI.style.display = "block";
  initializeUI();
});
async function initializeUI() {
  await renderTagList();
  await renderRulesList();
  await updateRuleCategoryOptions();
  await updateStatistics();
}
navTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const targetTab = tab.getAttribute("data-tab");
    navTabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    tabContents.forEach((content) => {
      content.classList.remove("active");
      if (content.id === `${targetTab}Tab`) {
        content.classList.add("active");
      }
    });
  });
});
activateAgentBtn?.addEventListener("click", () => {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs[0].id && tabs[0].url?.includes("mail.google.com")) {
      chrome.tabs.sendMessage(tabs[0].id, { action: "activateAgent" });
    } else {
      alert("Please select the Gmail tab.");
    }
  });
});
deactivateAgentBtn?.addEventListener("click", () => {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs[0].id && tabs[0].url?.includes("mail.google.com")) {
      chrome.tabs.sendMessage(tabs[0].id, { action: "deactivateAgent" });
    } else {
      alert("Please select the Gmail tab.");
    }
  });
});
addCategoryBtn?.addEventListener("click", async () => {
  const newTag = categoryInput.value.trim();
  if (newTag) {
    const tags = await loadTags();
    if (!tags.includes(newTag)) {
      const updated = [...tags, newTag];
      saveTags(updated);
      await renderTagList();
      await updateRuleCategoryOptions();
    }
    categoryInput.value = "";
  }
});
addRuleBtn?.addEventListener("click", async () => {
  const field = ruleField.value;
  const operator = ruleOperator.value;
  const value = ruleValue.value.trim();
  const category = ruleCategory.value;
  const caseSensitive = ruleCaseSensitive.checked;
  if (!value || !category) {
    alert("Please fill all fields");
    return;
  }
  const newRule = {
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
    createdAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  const rules = await loadUserRules();
  rules.push(newRule);
  await saveUserRules(rules);
  await renderRulesList();
  await updateStatistics();
  ruleValue.value = "";
  ruleCaseSensitive.checked = false;
});
importRulesBtn?.addEventListener("click", async () => {
  const categories = await loadTags();
  const defaultRules = generateDefaultRules(categories);
  const rules = await loadUserRules();
  const updatedRules = [...rules, ...defaultRules];
  await saveUserRules(updatedRules);
  await renderRulesList();
  await updateStatistics();
  alert(`Imported ${defaultRules.length} default rules!`);
});
clearDatabaseBtn?.addEventListener("click", () => {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs[0].id && tabs[0].url?.includes("mail.google.com")) {
      chrome.tabs.sendMessage(tabs[0].id, { action: "clearDatabase" });
      alert("Database clear requested. Please refresh Gmail.");
    } else {
      alert("Please select the Gmail tab.");
    }
  });
});
async function renderTagList() {
  const tags = await loadTags();
  categoryList.innerHTML = "";
  tags.forEach((tag, idx) => {
    const li = document.createElement("li");
    li.textContent = tag;
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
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
  rulesList.innerHTML = "";
  rules.forEach((rule) => {
    const ruleDiv = document.createElement("div");
    ruleDiv.className = "rule-item";
    const conditionsText = rule.conditions.map(
      (c) => `${c.field} ${c.operator} "${c.value}"`
    ).join(" AND ");
    ruleDiv.innerHTML = `
      <div>
        <strong>${rule.category}</strong><br>
        <span class="rule-conditions">${conditionsText}</span>
      </div>
      <div>
        <button class="danger-btn delete-rule-btn" data-rule-id="${rule.id}">Delete</button>
      </div>
    `;
    const deleteBtn = ruleDiv.querySelector(".delete-rule-btn");
    deleteBtn?.addEventListener("click", (e) => {
      e.preventDefault();
      deleteRule(rule.id);
    });
    rulesList.appendChild(ruleDiv);
  });
}
async function updateRuleCategoryOptions() {
  const tags = await loadTags();
  ruleCategory.innerHTML = '<option value="">Select category...</option>';
  tags.forEach((tag) => {
    const option = document.createElement("option");
    option.value = tag;
    option.textContent = tag;
    ruleCategory.appendChild(option);
  });
}
async function updateStatistics() {
  const rules = await loadUserRules();
  totalRules.textContent = rules.filter((r) => r.active).length.toString();
  chrome.storage.sync.get(["classificationStats"], (result) => {
    const stats = result.classificationStats || { totalClassified: 0 };
    totalClassified.textContent = stats.totalClassified.toString();
  });
}
function generateDefaultRules(categories) {
  const rules = [];
  let ruleId = Date.now();
  categories.forEach((category) => {
    const domains = DOMAIN_CATEGORIES[category] || [];
    domains.slice(0, 3).forEach((domain) => {
      rules.push({
        id: (ruleId++).toString(),
        name: `${category} - Domain: ${domain}`,
        category,
        conditions: [{
          field: "domain",
          operator: "contains",
          value: domain,
          caseSensitive: false
        }],
        priority: 2,
        active: true,
        createdAt: (/* @__PURE__ */ new Date()).toISOString()
      });
    });
    const keywords = KEYWORD_PATTERNS[category] || [];
    keywords.slice(0, 5).forEach((keyword) => {
      rules.push({
        id: (ruleId++).toString(),
        name: `${category} - Keyword: ${keyword}`,
        category,
        conditions: [{
          field: "keywords",
          operator: "contains",
          value: keyword,
          caseSensitive: false
        }],
        priority: 1,
        active: true,
        createdAt: (/* @__PURE__ */ new Date()).toISOString()
      });
    });
  });
  return rules;
}
