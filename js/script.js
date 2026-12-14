// Interacciones iniciales. Aquí construiremos la experiencia del regalo.
const surpriseButton = document.querySelector("#surprise-button");
const message = document.querySelector("#message");

surpriseButton?.addEventListener("click", () => {
  message.textContent = "¡La sorpresa se está preparando! 💗";
});
