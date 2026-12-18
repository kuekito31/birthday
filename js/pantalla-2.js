// Flores grandes, suaves y abundantes en el fondo de Pantalla 2.
const flowerField = document.querySelector("#flower-particles");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (flowerField && !reduceMotion) {
  const flowers = ["✿", "❀", "✽", "❁", "❃", "✾", "✤", "❋", "✼"];
  const colors = ["#e88bb5", "#bd9be7", "#83bea0", "#f0b6a0", "#e8c66f", "#a9cce9"];

  function createFlower() {
    const flower = document.createElement("span");
    const duration = 5 + Math.random() * 5;

    flower.className = "flower-particle";
    flower.textContent = flowers[Math.floor(Math.random() * flowers.length)];
    flower.style.left = `${Math.random() * 94 + 3}%`;
    flower.style.top = `${Math.random() * 92 + 4}%`;
    flower.style.fontSize = `${50 + Math.random() * 50}px`;
    flower.style.color = colors[Math.floor(Math.random() * colors.length)];
    flower.style.setProperty("--flower-duration", `${duration}s`);
    flower.style.setProperty("--flower-tilt", `${Math.random() * 90 - 45}deg`);
    flowerField.appendChild(flower);

    window.setTimeout(() => {
      flower.remove();
      window.setTimeout(createFlower, 120 + Math.random() * 650);
    }, duration * 1000);
  }

  // Mantiene muchas flores visibles al mismo tiempo sin tapar el contenido.
  for (let i = 0; i < 24; i += 1) {
    window.setTimeout(createFlower, Math.random() * 5000);
  }
}

// Carrusel horizontal: las tarjetas se seleccionan con flechas, puntos o clic.
const reasonTrack = document.querySelector("#reason-track");
const reasonWindow = document.querySelector("#reason-window");
const previousButton = document.querySelector("#reason-prev");
const nextButton = document.querySelector("#reason-next");
const dotsContainer = document.querySelector("#reason-dots");
const counter = document.querySelector("#reason-counter");

if (reasonTrack && reasonWindow) {
  const cardsForIntro = Array.from(reasonTrack.querySelectorAll(".reason-card"));
  if (window.gsap && !reduceMotion) {
    window.gsap.from(".reason-heading > *", {
      opacity: 0, y: 16, duration: 0.7, stagger: 0.12, ease: "power3.out"
    });
    window.gsap.from(cardsForIntro, {
      opacity: 0, y: 28, scale: 0.94, duration: 0.75,
      stagger: 0.1, ease: "power3.out", delay: 0.25,
      clearProps: "opacity,transform"
    });
    window.gsap.from(".reason-controls, .reason-navigation", {
      opacity: 0, y: 12, duration: 0.55, stagger: 0.12,
      ease: "power2.out", delay: 0.65
    });
  }
  const cards = Array.from(reasonTrack.querySelectorAll(".reason-card"));
  let activeIndex = 0;

  // Las tarjetas laterales conservan una altura común y compacta.
  // La tarjeta activa recupera su altura natural para mostrar todo su contenido.
  function updateRestingCardHeight() {
    cards.forEach(card => { card.style.height = "auto"; });
    const heights = cards.map(card => card.getBoundingClientRect().height).sort((a, b) => a - b);
    const middle = Math.floor(heights.length / 2);
    const restingHeight = heights.length % 2
      ? heights[middle]
      : (heights[middle - 1] + heights[middle]) / 2;

    reasonTrack.style.setProperty("--reason-card-rest-height", `${Math.round(restingHeight)}px`);
    cards.forEach(card => { card.style.removeProperty("height"); });
  }

  const dots = cards.map((card, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "reason-dot";
    dot.setAttribute("aria-label", `Ir a la tarjeta ${index + 1}`);
    dot.addEventListener("click", () => selectCard(index));
    dotsContainer.appendChild(dot);
    return dot;
  });

  function renderCarousel() {
    const activeCard = cards[activeIndex];
    const offset = activeCard.offsetLeft - (reasonWindow.clientWidth - activeCard.offsetWidth) / 2;
    reasonTrack.style.transform = `translateX(${-offset}px)`;

    cards.forEach((card, index) => {
      const selected = index === activeIndex;
      card.classList.toggle("is-active", selected);
      card.setAttribute("aria-pressed", String(selected));
    });

    dots.forEach((dot, index) => {
      dot.classList.toggle("is-active", index === activeIndex);
      dot.setAttribute("aria-current", index === activeIndex ? "true" : "false");
    });

    counter.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(cards.length).padStart(2, "0")}`;
    previousButton.disabled = activeIndex === 0;
    nextButton.disabled = activeIndex === cards.length - 1;
  }

  function selectCard(index) {
    activeIndex = Math.max(0, Math.min(index, cards.length - 1));
    renderCarousel();
  }

  previousButton.addEventListener("click", () => selectCard(activeIndex - 1));
  nextButton.addEventListener("click", () => selectCard(activeIndex + 1));

  cards.forEach((card, index) => {
    card.addEventListener("click", () => selectCard(index));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        selectCard(index);
      }
      if (event.key === "ArrowLeft") selectCard(activeIndex - 1);
      if (event.key === "ArrowRight") selectCard(activeIndex + 1);
    });
  });

  let touchStartX = 0;
  reasonWindow.addEventListener("touchstart", event => {
    touchStartX = event.changedTouches[0].screenX;
  }, { passive: true });
  reasonWindow.addEventListener("touchend", event => {
    const difference = event.changedTouches[0].screenX - touchStartX;
    if (Math.abs(difference) > 45) selectCard(activeIndex + (difference < 0 ? 1 : -1));
  }, { passive: true });

  window.addEventListener("resize", () => {
    updateRestingCardHeight();
    renderCarousel();
  });
  updateRestingCardHeight();
  renderCarousel();

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      updateRestingCardHeight();
      renderCarousel();
    });
  }
}
