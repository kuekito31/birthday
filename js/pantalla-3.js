// Una pequeña constelación interactiva: cada estrella despierta un pétalo.
const sky = document.querySelector("#constellation-sky");
const garden = document.querySelector("#moon-garden");
const stars = Array.from(document.querySelectorAll(".wish-star"));
const lines = Array.from(document.querySelectorAll(".constellation-lines line"));
const petals = Array.from(document.querySelectorAll(".bloom-petal"));
const progressText = document.querySelector("#star-progress-text");
const progressFill = document.querySelector("#star-progress-fill");
const message = document.querySelector("#star-message");
const reveal = document.querySelector("#constellation-reveal");

const wishes = [
  "Que nunca te falten razones pequeñas para sonreír. 🌷",
  "Que siempre encuentres un lugar donde puedas ser tú, sin filtros ni miedos.",
  "Que tus días tengan la suavidad de una tarde bonita y la emoción de algo nuevo.",
  "Que las personas que te rodean sepan cuidar la luz tan linda que llevas.",
  "Que cada sueño encuentre, poquito a poquito, la forma de hacerse realidad.",
  "Que incluso en los días difíciles recuerdes lo valiosa y especial que eres.",
  "Y que la vida te devuelva multiplicado todo lo bonito que compartes. ♡"
];

let found = 0;

// Ambient details: tiny stars stay decorative and never block the seven clickable wishes.
const decoration = document.querySelector("#sky-decoration");
const cometLayer = document.querySelector("#comet-layer");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (decoration) {
  const tinyStars = Array.from({ length: 42 }, (_, index) => {
    const star = document.createElement("span");
    const type = index % 5 === 0 ? "sparkle" : index % 3 === 0 ? "glow" : "dot";
    star.className = `sky-speck sky-speck--${type}`;
    star.style.setProperty("--x", `${(index * 37 + 11) % 97 + 1}%`);
    star.style.setProperty("--y", `${(index * 53 + 7) % 91 + 4}%`);
    star.style.setProperty("--delay", `${(index % 11) * -0.43}s`);
    star.style.setProperty("--size", `${index % 5 === 0 ? 5 : index % 3 === 0 ? 3 : 2}px`);
    decoration.appendChild(star);
    return star;
  });
}

function launchComet() {
  if (!cometLayer || reducedMotion || document.hidden) return;
  const comet = document.createElement("span");
  comet.className = "shooting-comet";
  comet.style.setProperty("--comet-top", `${8 + Math.random() * 58}%`);
  comet.style.setProperty("--comet-left", `${48 + Math.random() * 42}%`);
  comet.style.setProperty("--comet-duration", `${700 + Math.random() * 500}ms`);
  cometLayer.appendChild(comet);
  window.setTimeout(() => comet.remove(), 1500);
}

if (!reducedMotion) {
  const scheduleComet = () => {
    window.setTimeout(() => {
      launchComet();
      scheduleComet();
    }, 6500 + Math.random() * 8500);
  };
  window.setTimeout(scheduleComet, 2600);
}

stars.forEach((star, index) => {
  star.addEventListener("click", () => {
    if (star.classList.contains("is-found")) return;

    star.classList.add("is-found");
    star.setAttribute("aria-pressed", "true");
    lines[index].classList.add("is-drawn");
    petals[index].classList.add("is-awake");
    found += 1;

    progressText.textContent = `${found} de 7 luces encontradas`;
    progressFill.style.width = `${(found / stars.length) * 100}%`;
    message.textContent = wishes[index];
    garden.classList.add("is-growing");

    if (found === stars.length) {
      sky.classList.add("all-found");
      garden.classList.add("is-blooming");
      message.textContent = "Mira lo que hiciste... convertiste siete lucecitas en algo precioso. ♡";
      reveal.hidden = false;
      reveal.classList.add("is-visible");
    }
  });
});

if (reducedMotion) {
  document.documentElement.classList.add("reduce-constellation-motion");
}
