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

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.documentElement.classList.add("reduce-constellation-motion");
}
