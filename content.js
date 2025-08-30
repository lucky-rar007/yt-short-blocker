// content.js

// Function to remove YouTube Shorts from the feed
const removeShorts = () => {
  const feedItems = document.querySelectorAll('ytd-rich-item-renderer');
  feedItems.forEach((item) => {
    if (item.innerHTML.includes('Shorts') || item.querySelector('a')?.href.includes('shorts')) {
      item.style.display = 'none';
    }
  });
};

let observer = null;

function startBlocking() {
  removeShorts();
  if (!observer) {
    observer = new MutationObserver(removeShorts);
    observer.observe(document.body, { childList: true, subtree: true });
  }
}

function stopBlocking() {
  if (observer) {
    observer.disconnect();
    observer = null;
  }
  // Optionally, show previously hidden items (not implemented)
}

// Initial check on load
chrome.storage.local.get('isShortsBlocked', (data) => {
  if (data.isShortsBlocked) {
    startBlocking();
  }
});

// Listen for messages from popup.js
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'toggleShortsBlocker') {
    if (message.state) {
      startBlocking();
    } else {
      stopBlocking();
    }
  }
});