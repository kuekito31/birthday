// Interacciones y pequeños movimientos de la Pantalla 1.
const cards = [...document.querySelectorAll(".memory-card")];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const canAnimate = !reduceMotion && typeof window.gsap !== "undefined";

if (canAnimate) {
  const intro = window.gsap.timeline({ defaults: { ease: "power3.out" } });
  intro.from(".memory-heading .eyebrow", { y: -12, opacity: 0, duration: 0.55 })
    .from(".memory-title", { y: 18, opacity: 0, duration: 0.7 }, "-=0.3")
    .from(".memory-intro", { y: 12, opacity: 0, duration: 0.55 }, "-=0.4")
    .from(".memory-card", {
      y: 24, opacity: 0, rotate: 0, duration: 0.65, stagger: 0.13,
      clearProps: "transform"
    }, "-=0.25")
    .from(".page-navigation", { y: 10, opacity: 0, duration: 0.45 }, "-=0.25");
}

cards.forEach((card) => {
  const toggle = card.querySelector(".memory-card__toggle");
  const panel = card.querySelector(".memory-card__panel");
  const image = card.querySelector(".memory-photo img");
  const photo = card.querySelector(".memory-photo");
  let animating = false;

  toggle.addEventListener("click", () => {
    if (animating) return;
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    const shouldOpen = !isOpen;

    toggle.setAttribute("aria-expanded", String(shouldOpen));
    card.classList.toggle("is-open", shouldOpen);

    if (shouldOpen) {
      panel.hidden = false;
      if (canAnimate) {
        animating = true;
        window.gsap.fromTo(panel,
          { opacity: 0, scale: 0.94 },
          { opacity: 1, scale: 1, duration: 0.38, ease: "back.out(1.35)", onComplete: () => { animating = false; } }
        );
      }
    } else if (canAnimate) {
      animating = true;
      window.gsap.to(panel, {
        opacity: 0, scale: 0.96, duration: 0.2, ease: "power2.in",
        onComplete: () => {
          panel.hidden = true;
          window.gsap.set(panel, { clearProps: "opacity,transform" });
          animating = false;
        }
      });
    } else {
      panel.hidden = true;
    }
  });

  if (image && photo) {
    const showPlaceholder = () => photo.classList.add("photo-missing");
    image.addEventListener("error", showPlaceholder);
    if (image.complete && image.naturalWidth === 0) showPlaceholder();
  }
});
