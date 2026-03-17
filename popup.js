let settings = {
  isEnabled: true
};

const filterToggle = document.getElementById('filterToggle');
const statusBadge = document.getElementById('statusBadge');
const statusText = document.getElementById('statusText');
const removedCountEl = document.getElementById('removedCount');
const remainingCountEl = document.getElementById('remainingCount');

const loadSettings = () => {
  const stored = localStorage.getItem('linkedinJobFilter');
  if (stored) {
    try {
      settings = JSON.parse(stored);
    } catch (e) {}
  }
  filterToggle.checked = settings.isEnabled;
  updateStatus();
};

const updateStatus = () => {
  if (settings.isEnabled) {
    statusBadge.className = 'status-badge active';
    statusText.textContent = 'Filtering Active';
  } else {
    statusBadge.className = 'status-badge inactive';
    statusText.textContent = 'Disabled';
  }
};

const saveSettings = () => {
  localStorage.setItem('linkedinJobFilter', JSON.stringify(settings));
  
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs[0]?.url?.includes('linkedin.com/jobs')) {
      chrome.tabs.sendMessage(tabs[0].id, {
        type: 'updateSettings',
        isEnabled: settings.isEnabled
      });
    }
  });
  
  updateStatus();
};

filterToggle.addEventListener('change', (e) => {
  settings.isEnabled = e.target.checked;
  saveSettings();
});

chrome.runtime.onMessage.addListener((message) => {
  if (message.type === 'updateStats') {
    removedCountEl.textContent = message.removed;
    remainingCountEl.textContent = message.remaining;
  }
});

loadSettings();