// popup.js

const toggleButton = document.getElementById('toggleButton');

// Check the current state of the blocker
chrome.storage.local.get('isShortsBlocked', (data) => {
  const isShortsBlocked = data.isShortsBlocked || false;
  
  // Update the button text based on the state
  toggleButton.textContent = isShortsBlocked ? 'Disable Shorts Blocker' : 'Enable Shorts Blocker';
});

// Add an event listener for button clicks
toggleButton.addEventListener('click', () => {
  // Get the current state from storage
  chrome.storage.local.get('isShortsBlocked', (data) => {
    const newState = !(data.isShortsBlocked || false);

    // Update storage with the new state
    chrome.storage.local.set({ isShortsBlocked: newState }, () => {
      // Update the button text
      toggleButton.textContent = newState ? 'Disable Shorts Blocker' : 'Enable Shorts Blocker';

      // Send a message to content.js to toggle blocker
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs[0]?.id) {
          chrome.scripting.executeScript({
            target: { tabId: tabs[0].id },
            func: toggleShortsBlocker,
            args: [newState]  // Pass state to function
          });
        }
      });
    });
  });
});

// Function to send message to content.js to toggle the blocker
function toggleShortsBlocker(state) {
  if (state) {
    window.localStorage.setItem('blockShorts', 'true');
  } else {
    window.localStorage.setItem('blockShorts', 'false');
  }
}
