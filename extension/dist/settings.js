// settings.ts
function saveApiKey(apiKey) {
  chrome.storage.sync.set({ openaiApiKey: apiKey });
}
function loadApiKey() {
  return new Promise((resolve) => {
    chrome.storage.sync.get(["openaiApiKey"], (result) => {
      resolve(result.openaiApiKey || "");
    });
  });
}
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
var onboardingApiKey = document.getElementById("onboardingApiKey");
var submitApiKeyBtn = document.getElementById("submitApiKeyBtn");
var activateAgentBtn = document.getElementById("activateAgentBtn");
var deactivateAgentBtn = document.getElementById("deactivateAgentBtn");
var settingsBtn = document.getElementById("settingsBtn");
var settingsPanel = document.getElementById("settingsPanel");
var closeSettingsBtn = document.getElementById("closeSettingsBtn");
var addCategoryBtn = document.getElementById("addCategoryBtn");
var categoryInput = document.getElementById("categoryInput");
var categoryList = document.getElementById("categoryList");
var clearDatabaseBtn = document.getElementById("clearDatabaseBtn");
window.onload = async () => {
  const apiKey = await loadApiKey();
  if (!apiKey) {
    onboarding.style.display = "block";
    mainUI.style.display = "none";
  } else {
    onboarding.style.display = "none";
    mainUI.style.display = "block";
    renderTagList(await loadTags());
  }
};
submitApiKeyBtn?.addEventListener("click", () => {
  const key = onboardingApiKey.value.trim();
  if (key) {
    saveApiKey(key);
    onboarding.style.display = "none";
    mainUI.style.display = "block";
    renderTagList([]);
  }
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
settingsBtn?.addEventListener("click", () => {
  settingsPanel.style.display = "block";
});
closeSettingsBtn?.addEventListener("click", () => {
  settingsPanel.style.display = "none";
});
addCategoryBtn?.addEventListener("click", async () => {
  const newTag = categoryInput.value.trim();
  if (newTag) {
    const tags = await loadTags();
    if (!tags.includes(newTag)) {
      const updated = [...tags, newTag];
      saveTags(updated);
      renderTagList(updated);
    }
    categoryInput.value = "";
  }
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
function renderTagList(tags) {
  categoryList.innerHTML = "";
  tags.forEach((tag, idx) => {
    const li = document.createElement("li");
    li.className = "flex items-center justify-between py-1";
    li.textContent = tag;
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.className = "ml-2 bg-red-400 text-white px-2 py-1 rounded hover:bg-red-500";
    removeBtn.onclick = async () => {
      tags.splice(idx, 1);
      saveTags(tags);
      renderTagList(tags);
    };
    li.appendChild(removeBtn);
    categoryList.appendChild(li);
  });
}
