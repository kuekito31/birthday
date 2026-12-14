// Interacciones sencillas: cada recuerdo se despliega debajo de su tarjeta.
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

function closeCard(card) {
  const toggle = card.querySelector(".memory-card__toggle");
  const panel = card.querySelector(".memory-card__panel");
  toggle.setAttribute("aria-expanded", "false");
  card.classList.remove("is-open");

  if (canAnimate && !panel.hidden) {
    window.gsap.to(panel, {
      opacity: 0, y: -6, duration: 0.18, ease: "power2.in",
      onComplete: () => {
        panel.hidden = true;
        window.gsap.set(panel, { clearProps: "opacity,transform" });
      }
    });
  } else {
    panel.hidden = true;
  }
}

function openCard(card) {
  const toggle = card.querySelector(".memory-card__toggle");
  const panel = card.querySelector(".memory-card__panel");
  toggle.setAttribute("aria-expanded", "true");
  card.classList.add("is-open");
  panel.hidden = false;

  if (canAnimate) {
    window.gsap.fromTo(panel,
      { opacity: 0, y: -7 },
      { opacity: 1, y: 0, duration: 0.28, ease: "power2.out", clearProps: "transform" }
    );
  }
}

cards.forEach((card) => {
  const toggle = card.querySelector(".memory-card__toggle");
  const panel = card.querySelector(".memory-card__panel");
  const image = panel.querySelector(".memory-photo img");
  const photo = panel.querySelector(".memory-photo");

  toggle.addEventListener("click", () => {
    if (activeCard === card) {
      closeCard(card);
      activeCard = null;
      return;
    }

    if (activeCard) closeCard(activeCard);
    activeCard = card;
    openCard(card);
  });

  if (image && photo) {
    const showPlaceholder = () => photo.classList.add("photo-missing");
    image.addEventListener("error", showPlaceholder);
    if (image.complete && image.naturalWidth === 0) showPlaceholder();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || !activeCard) return;
  const card = activeCard;
  closeCard(card);
  activeCard = null;
  card.querySelector(".memory-card__toggle").focus();
});
