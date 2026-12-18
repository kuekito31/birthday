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
const flower = document.querySelector("#bloom-flower");
const intro = document.querySelector("#constellation-intro");

const wishes = [
  "Un 16 de Diciembre de 2005 nació Meri, una bebé tan linda y pequeña",
  "Meri era una niña feliz, linda e inocente y poco a poco fue creciendo y a su vez descubriendo, jugando," +  
  " riendo y divirtiendose muchito",
  "Al pasar los años lamentablemente mucho cambio... Meri paso por mucho, fue lastimada y herida multiples ocasiones",
  "Conocio a mucha gente en su camino... compañeros, amigos, parejas... y también perdio mucha gente importante...",
  "Pero a pesar de todo el dolor Meri siguío y sí... fue complicado llegar hasta aquí después de"
  + " 21 años",
  "Y sin darse cuenta un 23 de Junio de 2026 entro al directo de alguién...",
  "Y ese alguién no sabia que esa primera interacción... comenzaría una nueva y linda historias"
  +" con aquella chica llamada Meri ♡"
];

let found = 0;


// Ambient details: tiny stars stay decorative and never block the seven clickable wishes.
const decoration = document.querySelector("#sky-decoration");
const cometLayer = document.querySelector("#comet-layer");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
// GSAP mejora las entradas y las respuestas visuales; si el archivo local no carga,
// las interacciones originales con CSS siguen funcionando normalmente.
const motion = window.gsap || null;
if (motion && !reducedMotion) {
  motion.from(".constellation-kicker", { opacity: 0, y: -12, duration: 0.8, ease: "power2.out" });
  motion.from(".constellation-title", { opacity: 0, y: 18, duration: 1, ease: "power3.out" }, "-=0.45");
  motion.from(".constellation-intro", { opacity: 0, y: 12, duration: 0.8, ease: "power2.out" }, "-=0.55");
  motion.from(".wish-star", {
    opacity: 0, scale: 0.35, duration: 0.85, stagger: 0.11,
    ease: "back.out(1.8)", clearProps: "opacity,scale"
  }, "-=0.3");
  motion.from(".moon-garden", { opacity: 0, scale: 0.82, duration: 1.1, ease: "power2.out" }, "-=0.65");
}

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
    }, 3500 + Math.random() * 4500);
  };
  window.setTimeout(scheduleComet, 2600);
}

stars.forEach((star, index) => {
  star.addEventListener("click", () => {
    if (star.classList.contains("is-found")) return;

    star.classList.add("is-found");
    if (motion && !reducedMotion) {
      motion.fromTo(star, { filter: "brightness(1)", boxShadow: "0 0 12px rgba(255,221,164,.12)" }, {
        filter: "brightness(1.8)", boxShadow: "0 0 42px rgba(255,221,164,.72)",
        duration: 0.38, yoyo: true, repeat: 1, ease: "sine.inOut",
        onComplete: () => motion.set(star, { clearProps: "filter,boxShadow" })
      });
      motion.fromTo(lines[index], { strokeDashoffset: 100, opacity: 0 }, {
        strokeDashoffset: 0, opacity: 0.7, duration: 1.05, ease: "power2.inOut"
      });
    }
    star.setAttribute("aria-pressed", "true");
    // La estrella elegida conserva su propia línea, pero el deseo y el pétalo
    // avanzan en orden según cuántas estrellas distintas se han descubierto.
    lines[index].classList.add("is-drawn");
    petals[found].classList.add("is-awake");
    const wishIndex = found;
    found += 1;

    progressText.textContent = `${found} de 7 luces`;
    progressFill.style.width = `${(found / stars.length) * 100}%`;
    message.textContent = wishes[wishIndex];
    garden.classList.add("is-growing");

    if (found === stars.length) {
      sky.classList.add("all-found");
      garden.classList.add("is-blooming");
      // La séptima estrella conserva su deseo visible; ahora la flor desbloquea el cierre.
      flower.disabled = false;
      flower.classList.add("is-ready");
      flower.setAttribute("aria-label", "Presiona la flor para descubrir el mensaje final");
      intro.textContent = "Encontraste las siete estrellas... ahora presiona la flor del centro. ♡";
    }
  });
});


flower.addEventListener("click", () => {
  if (flower.disabled || found !== stars.length || !reveal.hidden) return;

  reveal.hidden = false;
  reveal.classList.add("is-visible");
  intro.textContent = "Un último mensajito, solo para ti. ♡";

  if (motion && !reducedMotion) {
    motion.fromTo(reveal, { autoAlpha: 0, y: 28, scale: 0.94 }, {
      autoAlpha: 1, y: 0, scale: 1, duration: 1.15, ease: "back.out(1.25)"
    });
    motion.fromTo(".bloom-core", { scale: 0.7 }, {
      scale: 1.16, duration: 0.65, yoyo: true, repeat: 1, ease: "power2.out"
    });
  }
});

if (reducedMotion) {
  document.documentElement.classList.add("reduce-constellation-motion");
}
