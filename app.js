/**
 * Reads the `message` query-param from the URL and renders it.
 * Example URL: https://your-site.github.io/message-viewer/?message=Hello+World
 */
(function () {
  const messageEl = document.getElementById("message");

  const params = new URLSearchParams(window.location.search);
  const raw = params.get("message");

  if (raw && raw.trim() !== "") {
    messageEl.textContent = decodeURIComponent(raw);
  } else {
    messageEl.textContent = "No message provided";
    messageEl.classList.add("error");
  }
})();
