// Abre y cierra cada tarjeta con una transición suave.
const cards = document.querySelectorAll(".memory-card");

cards.forEach((card) => {
  const toggle = card.querySelector(".memory-card__toggle");
  const panel = card.querySelector(".memory-card__panel");
  const image = card.querySelector(".memory-photo img");
  const photo = card.querySelector(".memory-photo");

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    panel.hidden = isOpen;
    card.classList.toggle("is-open", !isOpen);
  });

  if (image && photo) {
    const showPlaceholder = () => photo.classList.add("photo-missing");
    image.addEventListener("error", showPlaceholder);
    if (image.complete && image.naturalWidth === 0) showPlaceholder();
  }
});
