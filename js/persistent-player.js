// Reproductor persistente: vive en index.html mientras las pantallas cambian dentro del iframe.
(() => {
  const frame = document.querySelector("#birthday-content");
  const audio = document.querySelector("#birthday-background-audio");
  if (!frame || !audio) return;

  let musicStarted = false;

  window.addEventListener("message", event => {
    const sameOrigin = event.origin === window.location.origin;
    const localFileOrigin = window.location.protocol === "file:" && event.origin === "null";
    if ((!sameOrigin && !localFileOrigin) || event.source !== frame.contentWindow) return;
    if (!event.data || typeof event.data !== "object") return;

    if (event.data.type === "birthday:start-music") {
      musicStarted = true;
      audio.play().catch(() => {
        // Si el navegador no conserva la activación del clic entre marcos,
        // la música podrá iniciarse con el siguiente clic dentro de la experiencia.
      });
    }
  });

  frame.addEventListener("load", () => {
    let path = "";
    try {
      path = new URL(frame.contentWindow.location.href).pathname;
    } catch (error) {
      return;
    }

    const isMusicPage = path.endsWith("/pantalla-4.html");
    if (isMusicPage) {
      audio.pause();
      return;
    }

    if (musicStarted && audio.paused) {
      audio.play().catch(() => {});
    }
  });
})();
