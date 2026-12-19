const formatCount = new Intl.NumberFormat("en-US");
async function refreshMetric(id, format) {
  const label = document.getElementById(id);
  try {
    const response = await fetch("/api/" + id, { signal: AbortSignal.timeout(10000) });
    if (!response.ok) throw Error("Unavailable");
    label.textContent = format(await response.json());
    label.dataset.loaded = "true";
  } catch {
    if (!label.dataset.loaded) label.textContent = id === "ratings" ? "Ratings unavailable" : "Downloads unavailable";
  }
}

function refreshStats() {
  if (document.hidden) return;
  refreshMetric("ratings", ({count, average}) => count
    ? average.toFixed(1) + " / 5 · " + formatCount.format(count) + (count === 1 ? " rating" : " ratings")
    : "No ratings yet");
  refreshMetric("downloads", ({downloads}) =>
    formatCount.format(downloads) + (downloads === 1 ? " download" : " downloads"));
}
refreshStats();
document.addEventListener("visibilitychange", refreshStats);
setInterval(refreshStats, 60000);
