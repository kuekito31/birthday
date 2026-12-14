// Interacciones y pequeños movimientos de la Pantalla 1.
const cards = [...document.querySelectorAll(".memory-card")];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const canAnimate = !reduceMotion && typeof window.gsap !== "undefined";
let activeCard = null;

if (canAnimate) {
  const intro = window.gsap.timeline({ defaults: { ease: "power3.out" } });
  intro.from(".memory-heading .eyebrow", { y: -12, opacity: 0, duration: 0.55 })
    .from(".memory-title", { y: 18, opacity: 0, duration: 0.7 }, "-=0.3")
    .from(".memory-intro", { y: 12, opacity: 0, duration: 0.55 }, "-=0.4")
    .from(".memory-card", {
      y: 24, opacity: 0, duration: 0.65, stagger: 0.13,
      clearProps: "transform"
    }, "-=0.25")
    .from(".page-navigation", { y: 10, opacity: 0, duration: 0.45 }, "-=0.25");
}

function setCardState(card, isOpen) {
  const toggle = card.querySelector(".memory-card__toggle");
  const panel = card.querySelector(".memory-card__panel");
  toggle.setAttribute("aria-expanded", String(isOpen));
  card.classList.toggle("is-open", isOpen);

  if (isOpen) {
    panel.hidden = false;
    if (canAnimate) {
      window.gsap.fromTo(panel,
        { opacity: 0, scale: 0.94, y: 8 },
        { opacity: 1, scale: 1, y: 0, duration: 0.42, ease: "back.out(1.25)", clearProps: "transform" }
      );
    }
  } else if (canAnimate && !panel.hidden) {
    window.gsap.to(panel, {
      opacity: 0, scale: 0.97, y: 5, duration: 0.2, ease: "power2.in",
      onComplete: () => {
        panel.hidden = true;
        window.gsap.set(panel, { clearProps: "opacity,transform" });
      }
    });
  } else {
    panel.hidden = true;
  }
}

cards.forEach((card) => {
  const toggle = card.querySelector(".memory-card__toggle");
  const image = card.querySelector(".memory-photo img");
  const photo = card.querySelector(".memory-photo");

  toggle.addEventListener("click", () => {
    const shouldOpen = toggle.getAttribute("aria-expanded") !== "true";

    if (shouldOpen) {
      if (activeCard && activeCard !== card) setCardState(activeCard, false);
      activeCard = card;
      setCardState(card, true);
    } else {
      setCardState(card, false);
      activeCard = null;
    }
  });

  if (image && photo) {
    const showPlaceholder = () => photo.classList.add("photo-missing");
    image.addEventListener("error", showPlaceholder);
    if (image.complete && image.naturalWidth === 0) showPlaceholder();
  }
});

// Escape cierra el recuerdo abierto y devuelve el foco a su tarjeta.
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || !activeCard) return;
  const cardToClose = activeCard;
  activeCard = null;
  setCardState(cardToClose, false);
  cardToClose.querySelector(".memory-card__toggle").focus();
});
