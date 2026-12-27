async function getClientIP() {  try {    const response = await fetch("https://api.ipify.org?format=json");    const data = await response.json();
    return data.ip;
  } catch (err) {
    console.error("Failed to fetch IP:", err);
    return null;
  }
}

document.getElementById("trackBtn").addEventListener("click", async () => {
  const ip = await getClientIP();
  fetch("/api/logClick", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ip,
      button: "trackBtn",
      timestamp: new Date().toISOString(),
    }),
  });
});
