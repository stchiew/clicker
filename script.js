document.getElementById("trackBtn").addEventListener("click", () => {
  fetch("/api/logClick", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      button: "trackBtn",
      timestamp: new Date().toISOString(),
    }),
  });
});
