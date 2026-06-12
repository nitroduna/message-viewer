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
    messageEl.textContent = "No message provided.";
    messageEl.classList.add("error");
  }
})();

/**
 * Navigates back in history, or redirects to the origin root if there is
 * no previous page (e.g. the user landed directly on this URL).
 */
function goBack() {
  if (document.referrer && document.referrer !== window.location.href) {
    history.back();
  } else {
    window.location.href = "/";
  }
}

