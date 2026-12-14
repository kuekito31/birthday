// Globos decorativos: cada uno recibe una posición, tamaño, color y ritmo aleatorios.
const balloonField = document.querySelector("#balloon-field");

if (balloonField && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const colors = ["#f28db8", "#f7b0c9", "#b9a4ed", "#9ed9ed", "#a8dfce", "#ffca9f", "#ffdf8c", "#d99acb"];
  const balloonCount = 24;

  for (let i = 0; i < balloonCount; i += 1) {
    const balloon = document.createElement("span");
    const string = document.createElement("span");
    const size = 34 + Math.random() * 34;

    balloon.className = "balloon";
    string.className = "string";
    balloon.appendChild(string);
    balloon.style.setProperty("--left", `${Math.random() * 100}%`);
    balloon.style.setProperty("--size", `${size}px`);
    balloon.style.setProperty("--balloon-color", colors[Math.floor(Math.random() * colors.length)]);
    balloon.style.setProperty("--duration", `${13 + Math.random() * 13}s`);
    balloon.style.setProperty("--delay", `${-Math.random() * 26}s`);
    balloonField.appendChild(balloon);
  }
}


// Animaciones de entrada y partículas suaves para la portada.
// Las animaciones decorativas se desactivan si el usuario prefiere movimiento reducido.
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const birthdayPage = document.querySelector(".birthday-page");

function animateBirthdayCard() {
  if (prefersReducedMotion || !window.gsap || !birthdayPage) return;

  const gsap = window.gsap;
  const card = birthdayPage.querySelector(".birthday-card");
  const elements = card?.querySelectorAll(".eyebrow, h1, .subtitle, .continue-button, .little-note");

  if (!card || !elements?.length) return;

  gsap.fromTo(card,
    { autoAlpha: 0, y: 22, scale: 0.975 },
    { autoAlpha: 1, y: 0, scale: 1, duration: 0.9, ease: "power3.out" }
  );

  gsap.fromTo(elements,
    { autoAlpha: 0, y: 16 },
    {
      autoAlpha: 1,
      y: 0,
      duration: 0.72,
      stagger: 0.12,
      delay: 0.16,
      ease: "power2.out",
      clearProps: "opacity,visibility,transform"
    }
  );

  const button = card.querySelector(".continue-button");
  const arrow = button?.querySelector("span");

  if (button) {
    button.addEventListener("pointerenter", () => {
      gsap.to(button, { y: -3, scale: 1.045, duration: 0.22, ease: "power2.out" });
      if (arrow) gsap.to(arrow, { x: 4, duration: 0.22, ease: "power2.out" });
    });
    button.addEventListener("pointerleave", () => {
      gsap.to(button, { y: 0, scale: 1, duration: 0.25, ease: "power2.out" });
      if (arrow) gsap.to(arrow, { x: 0, duration: 0.25, ease: "power2.out" });
    });
    button.addEventListener("focus", () => {
      gsap.to(button, { scale: 1.035, duration: 0.2, ease: "power2.out" });
    });
    button.addEventListener("blur", () => {
      gsap.to(button, { scale: 1, duration: 0.2, ease: "power2.out" });
    });
  }
}

async function setupBirthdayParticles() {
  const container = document.querySelector("#birthday-particles");
  if (prefersReducedMotion || !container || !window.tsParticles) return;

  try {
    if (typeof window.loadFull !== "function") {
      throw new Error("No se encontró loadFull en el bundle local de tsParticles.");
    }

    await window.loadFull(window.tsParticles);
    await window.tsParticles.load({
      id: "birthday-particles",
      options: {
        fullScreen: { enable: false },
        fpsLimit: 30,
        detectRetina: false,
        particles: {
          number: { value: 42, density: { enable: true, area: 850 } },
          // Tonos con más contraste, pero dentro de la paleta romántica de la portada.
          color: { value: ["#ffffff", "#e85d9b", "#a783ed", "#55b7c5", "#f2b84b"] },
          shape: { type: "circle" },
          opacity: {
            value: { min: 0.42, max: 0.92 },
            animation: { enable: true, speed: 0.7, minimumValue: 0.28, sync: false }
          },
          size: { value: { min: 2, max: 4.5 } },
          shadow: {
            enable: true,
            color: "#f7b6d5",
            blur: 7,
            offset: { x: 0, y: 0 }
          },
          move: {
            enable: true,
            direction: "top",
            speed: { min: 0.16, max: 0.5 },
            random: true,
            straight: false,
            outModes: { default: "out" }
          }
        },
        interactivity: {
          events: { onHover: { enable: false }, onClick: { enable: false } }
        }
      }
    });
  } catch (error) {
    console.warn("Las partículas decorativas no pudieron iniciarse; la portada seguirá funcionando.", error);
  }
}

animateBirthdayCard();
setupBirthdayParticles();
