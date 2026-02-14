chrome.runtime.onInstalled.addListener(() => {
  console.log('Meeting Cost Calculator installed - Cyberpunk Neon Edition');
  chrome.storage.local.set({ installDate: new Date().toISOString() });
});

chrome.runtime.onStartup.addListener(() => {
  console.log('Meeting Cost Calculator started');
});