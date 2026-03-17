let filterEnabled = true;

const getSettings = () => {
  try {
    const stored = localStorage.getItem('linkedinJobFilter');
    if (stored) {
      const settings = JSON.parse(stored);
      filterEnabled = settings.isEnabled !== false;
    }
  } catch (e) {}
};

getSettings();

const isEasyApply = (card) => {
  const footerText = card.textContent.toLowerCase();
  return footerText.includes('easy apply') || 
         card.querySelector('.job-card-list__icon[href*="linkedin-bug"]') !== null;
};

const isPromoted = (card) => {
  const footerText = card.textContent.toLowerCase();
  return footerText.includes('promoted');
};

const hideJobCard = (card) => {
  card.style.display = 'none';
};

const showJobCard = (card) => {
  if (card.dataset.manuallyHidden !== 'true') {
    card.style.display = '';
  }
};

const processJobs = () => {
  if (!filterEnabled) {
    const allCards = document.querySelectorAll('.scaffold-layout__list-item');
    allCards.forEach(showJobCard);
    return { hidden: 0, visible: allCards.length };
  }

  let hiddenCount = 0;
  let visibleCount = 0;

  const jobCards = document.querySelectorAll('.scaffold-layout__list-item');
  
  jobCards.forEach(card => {
    const easyApply = isEasyApply(card);
    const promoted = isPromoted(card);
    
    const shouldHide = easyApply || (promoted && easyApply);
    
    if (shouldHide) {
      hideJobCard(card);
      hiddenCount++;
    } else {
      showJobCard(card);
      visibleCount++;
    }
  });

  return { hidden: hiddenCount, visible: visibleCount };
};

const runFilter = () => {
  const result = processJobs();
  
  try {
    chrome.runtime.sendMessage({
      type: 'updateStats',
      removed: result.hidden,
      remaining: result.visible
    });
  } catch (e) {}
};

let debounceTimer;
const debounceFilter = () => {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(runFilter, 100);
};

const observer = new MutationObserver((mutations) => {
  let shouldRun = false;
  mutations.forEach(mutation => {
    if (mutation.addedNodes.length > 0) {
      shouldRun = true;
    }
  });
  if (shouldRun) {
    debounceFilter();
  }
});

const initObserver = () => {
  const listContainer = document.querySelector('.scaffold-layout__list');
  if (listContainer) {
    observer.observe(listContainer, { childList: true, subtree: true });
  }
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    initObserver();
    runFilter();
  });
} else {
  initObserver();
  runFilter();
}

chrome.runtime.onMessage.addListener((message) => {
  if (message.type === 'updateSettings') {
    filterEnabled = message.isEnabled;
    
    document.querySelectorAll('.scaffold-layout__list-item').forEach(card => {
      if (card.style.display === 'none') {
        card.style.display = '';
        card.dataset.manuallyHidden = 'true';
      } else {
        delete card.dataset.manuallyHidden;
      }
    });
    
    runFilter();
  }
});