document.getElementById("scanBtn").addEventListener("click", async () => {
  const statusEl = document.getElementById("status");
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  chrome.tabs.sendMessage(tab.id, { action: "SCAN_FIELDS" }, (response) => {
    if (chrome.runtime.lastError) {
      statusEl.textContent = "Error: Reload the webpage and try again.";
      return;
    }
    statusEl.textContent = `Found ${response.fields.length} input field(s). Check DevTools Console.`;
    console.log("Scanned fields:", response.fields);
  });
});
