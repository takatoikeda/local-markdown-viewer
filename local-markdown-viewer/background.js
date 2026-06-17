/* アイコンクリックでファイル選択ビューワーを開く */
chrome.action.onClicked.addListener(function () {
  chrome.tabs.create({ url: chrome.runtime.getURL("viewer.html") });
});
