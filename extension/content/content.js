chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "SCAN_FIELDS") {
    const inputs = Array.from(document.querySelectorAll("input, textarea, select"));

    const fields = inputs
      .filter((el) => el.type !== "hidden" && el.type !== "password" && el.type !== "submit")
      .map((el, index) => {
        // Find associated <label for="..."> if it exists
        const labelEl = el.id ? document.querySelector(`label[for="${el.id}"]`) : null;
        return {
          index,
          tag: el.tagName.toLowerCase(),
          type: el.type || "text",
          name: el.name || "",
          id: el.id || "",
          placeholder: el.placeholder || "",
          ariaLabel: el.getAttribute("aria-label") || "",
          label: labelEl ? labelEl.innerText.trim() : "",
        };
      });

    console.log("[QuickFill] Scanned fields:", fields);
    sendResponse({ fields });
  }
  return true;
});
