let currentTab = null;
let startTime = null;

chrome.tabs.onActivated.addListener(async (activeInfo) => {
    const tab = await chrome.tabs.get(activeInfo.tabId);
    trackTime(tab.url);
});

chrome.tabs.onUpdated.addListener((id, change, tab) => {
    if (change.status === "complete") {
        trackTime(tab.url);
    }
});

function trackTime(url) {
    if (!url || !url.startsWith("http")) return;

    const domain = new URL(url).hostname.replace("www.", "");
    const now = Date.now();

    if (currentTab && startTime) {
        const timeSpent = Math.floor((now - startTime) / 1000);
        sendData(currentTab, timeSpent);
    }

    currentTab = domain;
    startTime = now;
}

function sendData(domain, time) {
    fetch("http://localhost:4000/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ domain, timeSpent: time })
    });
}
