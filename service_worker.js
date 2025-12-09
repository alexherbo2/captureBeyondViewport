chrome.action.onClicked.addListener(async (tab) => {
  await chrome.debugger.attach(
    {
      tabId: tab.id,
    },
    "1.3",
  );
  const result = await chrome.debugger.sendCommand(
    {
      tabId: tab.id,
    },
    "Page.captureScreenshot",
    {
      "format": "png",
      "captureBeyondViewport": true,
    },
  );
  await chrome.downloads.download({
    url: `data:application/octet-stream;base64,${result.data}`,
    filename: "screenshot.png",
  });
  await chrome.debugger.detach(
    {
      tabId: tab.id,
    },
  );
});
