// Inicia la banda sonora desde el primer clic de la portada.
document.addEventListener("DOMContentLoaded", () => {
  const continueLink = document.querySelector(".continue-button");
  if (!continueLink) return;

  continueLink.addEventListener("click", () => {
    if (window.parent !== window) {
      // Los archivos abiertos con file:// tienen un origen opaco ("null").
      // En ese caso se usa "*" y el documento padre valida el origen y la ventana emisora.
      const targetOrigin = window.location.origin === "null" ? "*" : window.location.origin;
      window.parent.postMessage({ type: "birthday:start-music" }, targetOrigin);
    }
  });
});
