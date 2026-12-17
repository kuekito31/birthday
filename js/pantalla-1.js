// Interacciones sencillas: cada recuerdo se despliega debajo de su tarjeta.
const cards = [...document.querySelectorAll(".memory-card")];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const canAnimate = !reduceMotion && typeof window.gsap !== "undefined";

let activeCard = null;

// Pequeños corazones que flotan por detrás del contenido, sin interceptar clics.
const heartLayer = document.getElementById("heart-drift-layer");
if (heartLayer && !reduceMotion) {
  const heartColors = ["#f28bb7", "#eaa0cb", "#b99be8", "#8fcbb2", "#f2b6a0", "#e7a9dc", "#f0c978"];
  const heartShapes = ["♥", "♡", "♥", "ღ", "♡"];
  const heartCount = window.matchMedia("(max-width: 760px)").matches ? 13 : 21;

  for (let index = 0; index < heartCount; index += 1) {
    const heart = document.createElement("span");
    heart.className = "heart-drift";
    heart.textContent = heartShapes[Math.floor(Math.random() * heartShapes.length)];
    heart.style.setProperty("--heart-x", `${Math.random() * 96 + 2}%`);
    const isMobile = window.matchMedia("(max-width: 760px)").matches;
    heart.style.setProperty("--heart-size", `${Math.random() * (isMobile ? 16 : 20) + (isMobile ? 18 : 20)}px`);
    heart.style.setProperty("--heart-color", heartColors[Math.floor(Math.random() * heartColors.length)]);
    heart.style.setProperty("--heart-duration", `${Math.random() * 9 + 12}s`);
    heart.style.setProperty("--heart-delay", `${-Math.random() * 20}s`);
    heart.style.setProperty("--heart-sway", `${Math.random() * 100 - 50}px`);
    heart.style.setProperty("--heart-opacity", `${Math.random() * .2 + .70}`);
    heartLayer.appendChild(heart);
  }
}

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
