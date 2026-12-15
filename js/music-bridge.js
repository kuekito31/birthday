// Inicia la banda sonora desde el primer clic de la portada.
document.addEventListener("DOMContentLoaded", () => {
  const continueLink = document.querySelector(".continue-button");
  if (!continueLink) return;

  continueLink.addEventListener("click", () => {
    if (window.parent !== window) {
      window.parent.postMessage({ type: "birthday:start-music" }, window.location.origin);
    }
  });
});
