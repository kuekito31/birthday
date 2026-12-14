// Interacciones y pequeños movimientos de la Pantalla 1.
const cards = [...document.querySelectorAll(".memory-card")];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const canAnimate = !reduceMotion && typeof window.gsap !== "undefined";
let activeCard = null;

const backdrop = document.createElement("div");
backdrop.className = "memory-backdrop";
backdrop.setAttribute("aria-hidden", "true");
document.body.append(backdrop);

// Los paneles se trasladan al body para que position: fixed no quede atrapado
// por las transformaciones, el overflow o los filtros de las tarjetas.
cards.forEach((card) => {
  const panel = card.querySelector(".memory-card__panel");
  card.memoryPanel = panel;
  document.body.append(panel);
});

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

function closeActiveCard(restoreFocus = true) {
  if (!activeCard) return;
  const card = activeCard;
  const toggle = card.querySelector(".memory-card__toggle");
  const panel = card.memoryPanel;
  activeCard = null;
  toggle.setAttribute("aria-expanded", "false");
  card.classList.remove("is-open");
  backdrop.classList.remove("is-visible");

  const finish = () => {
    panel.hidden = true;
    if (canAnimate) window.gsap.set(panel, { clearProps: "opacity,transform" });
    if (restoreFocus) toggle.focus();
  };

  if (canAnimate) {
    window.gsap.to(panel, {
      opacity: 0, scale: 0.97, y: 8, duration: 0.2, ease: "power2.in",
      onComplete: finish
    });
  } else {
    finish();
  }
}

function openCard(card) {
  const toggle = card.querySelector(".memory-card__toggle");
  const panel = card.memoryPanel;
  activeCard = card;
  toggle.setAttribute("aria-expanded", "true");
  card.classList.add("is-open");
  panel.hidden = false;
  backdrop.classList.add("is-visible");

  if (canAnimate) {
    window.gsap.fromTo(panel,
      { opacity: 0, scale: 0.94, y: 12 },
      { opacity: 1, scale: 1, y: 0, duration: 0.42, ease: "back.out(1.25)", clearProps: "transform" }
    );
  }
}

cards.forEach((card) => {
  const toggle = card.querySelector(".memory-card__toggle");
  const panel = card.memoryPanel;
  const image = panel.querySelector(".memory-photo img");
  const photo = panel.querySelector(".memory-photo");

  toggle.addEventListener("click", () => {
    if (activeCard === card) {
      closeActiveCard(false);
      return;
    }
    if (activeCard) closeActiveCard(false);
    openCard(card);
  });

  if (image && photo) {
    const showPlaceholder = () => photo.classList.add("photo-missing");
    image.addEventListener("error", showPlaceholder);
    if (image.complete && image.naturalWidth === 0) showPlaceholder();
  }
});

backdrop.addEventListener("click", () => closeActiveCard());
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && activeCard) closeActiveCard();
});
