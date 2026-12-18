// Pantalla 4: cuatro momentos del día y un pequeño cierre musical.
const page = document.querySelector("#music-page");
const sceneButtons = [...document.querySelectorAll("[data-scene-button]")];
const cards = [...document.querySelectorAll("[data-scene-card]")];
const status = document.querySelector("#music-status");
const finalAudio = document.querySelector("#final-night-audio");
const finalBlock = document.querySelector("#music-final");
const karaokeLine = document.querySelector("#karaoke-line");
const karaokeProgress = document.querySelector("#karaoke-progress");
const nightAudioToggle = document.querySelector("#night-audio-toggle");
const title = document.querySelector("#music-title");
const subtitle = document.querySelector("#music-subtitle");
const kicker = document.querySelector("#music-kicker");

const sceneCopy = {
  dawn: ["Un cielo que despierta", "Como esos comienzos que llegan despacito y lo llenan todo de luz.", "CUANDO EL MUNDO DESPIERTA"],
  day: ["Canciones bajo el sol", "Hay melodías que hacen que hasta un día normal se sienta especial. ♡", "UNA BANDA SONORA PARA TI"],
  sunset: ["Cuando el cielo se pinta de ti", "Para esos momentos que uno quisiera guardar un ratito más.", "UN POQUITO DE NOSTALGIA BONITA"],
  night: ["Quédate un ratito aquí", "Esta última parte es solamente para ti.", "CUANDO TODO SE QUEDA EN SILENCIO"]
};

// GSAP y tsParticles son locales; si no están disponibles, las animaciones CSS siguen funcionando.
const motion = window.gsap || null;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let rainParticles = null;

async function setupRainParticles() {
  if (reducedMotion || !window.tsParticles || typeof window.tsParticles.load !== "function") return;
  try {
    // El bundle v4 expone loadFull, pero sus plugins deben registrarse antes de crear partículas.
    if (typeof window.loadFull !== "function") {
      throw new Error("No se encontró loadFull en el bundle local de tsParticles.");
    }
    await window.loadFull(window.tsParticles);

    rainParticles = await window.tsParticles.load({
      id: "music-rain-particles",
      options: {
        fullScreen: { enable: false },
        background: { color: { value: "transparent" } },
        detectRetina: true,
        fpsLimit: 30,
        particles: {
          number: { value: 64, density: { enable: true, area: 950 } },
          color: { value: "#dce8ff" },
          shape: { type: "line" },
          opacity: { value: { min: 0.16, max: 0.42 } },
          size: { value: { min: 7, max: 17 } },
          move: {
            enable: true, direction: "bottom-left", straight: true,
            speed: { min: 16, max: 24 }, outModes: { default: "out" }
          },
          rotate: { value: 12, direction: "counter-clockwise" }
        },
        interactivity: { events: { onHover: { enable: false }, onClick: { enable: false } } }
      }
    });
    // Mantener siempre la lluvia CSS: si el canvas no pinta por alguna razón,
    // la escena conserva el efecto sin depender de la librería.
    if (activeScene === "night") rainParticles.play();
    else rainParticles.pause();
  } catch (error) {
    console.warn("No se pudo iniciar tsParticles; se conservará la lluvia CSS.", error);
    rainParticles = null;
  }
}

function animateSceneContent() {
  if (!motion || reducedMotion) return;
  motion.fromTo([title, subtitle, kicker],
    { opacity: 0, y: 12 },
    { opacity: 1, y: 0, duration: 0.55, stagger: 0.07, ease: "power2.out", clearProps: "all" }
  );
  const visibleCards = cards.filter(card => !card.hidden);
  if (visibleCards.length) {
    motion.fromTo(visibleCards,
      { opacity: 0, y: 22, scale: 0.96 },
      { opacity: 1, y: 0, scale: 1, duration: 0.65, stagger: 0.12, ease: "back.out(1.25)", clearProps: "opacity,transform" },
      "-=0.2"
    );
  }
}

// Mensajes originales, no letras de canciones. Cambia el texto y la duración de cada uno.
const nightMessages = [
  { text: "Hay personas que llegan y, sin hacer ruido, vuelven más bonito el mundo.", duration: 6500 },
  { text: "A veces una canción empieza a sonar... y de alguna manera termina recordándome a ti.", duration: 6500 },
  { text: "Ojalá pudieras verte con un poquito de los ojos con los que te ven quienes te quieren.", duration: 7000 },
  { text: "Porque tienes esa forma tan tuya de hacer especiales hasta los momentos más sencillos.", duration: 7000 },
  { text: "Y si algún día la noche se siente demasiado larga, recuerda que también mereces cosas bonitas.", duration: 7500 },
  { text: "Feliz cumpleaños, Meri. Que nunca te falten motivos para volver a sonreír. ♡", duration: 8000 }
];

let activeScene = "dawn";
let activeSong = null;
let karaokeTimer = null;
let karaokeIndex = 0;
let dawnPlayed = false;

// Paisaje procedural: cada visita crea una composición distinta sin mover los controles.
function buildLivingLandscape() {
  const sky = document.querySelector(".music-sky-art");
  if (!sky || sky.querySelector(".music-random-scenery")) return;
  const scenery = document.createElement("div");
  scenery.className = "music-random-scenery";
  scenery.setAttribute("aria-hidden", "true");

  const cloudLayer = document.createElement("div");
  cloudLayer.className = "random-cloud-layer";
  for (let i = 0; i < 5; i++) {
    const cloud = document.createElement("span");
    cloud.className = "random-cloud random-cloud--" + (i % 3 + 1);
    cloud.style.top = (8 + Math.random() * 38) + "%";
    cloud.style.setProperty("--cloud-scale", (0.55 + Math.random() * 0.7).toFixed(2));
    cloud.style.setProperty("--cloud-duration", (34 + Math.random() * 34) + "s");
    cloud.style.animationDelay = (-Math.random() * 40) + "s";
    cloudLayer.appendChild(cloud);
  }
  scenery.appendChild(cloudLayer);

  const mountainLayer = document.createElement("div");
  mountainLayer.className = "random-mountain-layer";
  for (let i = 0; i < 2; i++) {
    const mountain = document.createElement("span");
    mountain.className = "random-mountain";
    mountain.style.left = (18 + Math.random() * 58) + "%";
    mountain.style.setProperty("--mountain-size", (90 + Math.random() * 115) + "px");
    mountainLayer.appendChild(mountain);
  }
  scenery.appendChild(mountainLayer);

  if (Math.random() > 0.42) {
    const lake = document.createElement("span");
    lake.className = "random-lake";
    lake.style.left = (12 + Math.random() * 65) + "%";
    scenery.appendChild(lake);
  }

  const treeLayer = document.createElement("div");
  treeLayer.className = "random-tree-layer";
  const treeCount = 5 + Math.floor(Math.random() * 5);
  for (let i = 0; i < treeCount; i++) {
    const tree = document.createElement("span");
    tree.className = "random-tree";
    tree.style.left = (4 + Math.random() * 92) + "%";
    tree.style.setProperty("--tree-size", (34 + Math.random() * 56) + "px");
    tree.style.setProperty("--tree-tall", (48 + Math.random() * 48) + "px");
    tree.style.setProperty("--tree-depth", (0.55 + Math.random() * 0.55).toFixed(2));
    treeLayer.appendChild(tree);
  }
  scenery.appendChild(treeLayer);

  const flowerLayer = document.createElement("div");
  flowerLayer.className = "random-flower-layer";
  const flowerCount = 7 + Math.floor(Math.random() * 8);
  for (let i = 0; i < flowerCount; i++) {
    const flower = document.createElement("span");
    flower.className = "random-flower";
    flower.textContent = ["✿", "❀", "✾", "✧"][Math.floor(Math.random() * 4)];
    flower.style.left = (2 + Math.random() * 96) + "%";
    flower.style.setProperty("--flower-size", (10 + Math.random() * 15) + "px");
    flower.style.bottom = (5 + Math.random() * 45) + "%";
    flowerLayer.appendChild(flower);
  }
  scenery.appendChild(flowerLayer);

  const walker = document.createElement("span");
  walker.className = "little-walker";
  walker.innerHTML = '<i></i><b></b><em></em>';
  scenery.appendChild(walker);
  sky.insertBefore(scenery, sky.querySelector(".music-rain"));
}

function stopSongCards() {
  cards.forEach(card => {
    const audio = card.querySelector("audio");
    const button = card.querySelector(".song-play");
    if (audio) { audio.pause(); audio.currentTime = 0; }
    if (button) button.classList.remove("is-playing");
  });
  activeSong = null;
}

function stopKaraoke() {
  window.clearTimeout(karaokeTimer);
  karaokeTimer = null;
  finalAudio.pause();
  finalAudio.currentTime = 0;
}

function showNightMessage() {
  const item = nightMessages[karaokeIndex];
  karaokeLine.classList.remove("is-changing");
  void karaokeLine.offsetWidth;
  karaokeLine.textContent = item.text;
  karaokeLine.classList.add("is-changing");
  karaokeProgress.classList.remove("is-running");
  karaokeProgress.style.setProperty("--line-duration", `${item.duration}ms`);
  void karaokeProgress.offsetWidth;
  karaokeProgress.classList.add("is-running");
  karaokeTimer = window.setTimeout(() => {
    karaokeIndex = (karaokeIndex + 1) % nightMessages.length;
    showNightMessage();
  }, item.duration);
}

function enterNight() {
  // Se solicita la reproducción en el mismo instante del clic en «Noche»,
  // antes de cualquier otra operación que pueda perder el permiso de autoplay.
  const playback = finalAudio.play();

  stopSongCards();
  page.classList.add("is-final-night");
  if (rainParticles) rainParticles.play();
  finalBlock.hidden = false;
  karaokeIndex = 0;
  showNightMessage();
  if (motion && !reducedMotion) {
    motion.fromTo(finalBlock, { opacity: 0, y: 24, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 1, ease: "power3.out" });
  }
  nightAudioToggle.textContent = "Ⅱ Pausar canción";
  status.textContent = "Un último momento para ti… ♡";

  playback.then(() => {
    nightAudioToggle.textContent = "Ⅱ Pausar canción";
    status.textContent = "La lluvia acompaña esta canción y estos pequeños mensajes. ♡";
  }).catch(() => {
    nightAudioToggle.textContent = "▶ Reproducir canción";
    status.textContent = "Añade tu canción en assets/audio/noche-final.mp3 y pulsa reproducir aquí.";
  });
}

nightAudioToggle.addEventListener("click", async () => {
  if (finalAudio.paused) {
    try {
      await finalAudio.play();
      nightAudioToggle.textContent = "Ⅱ Pausar canción";
      status.textContent = "La lluvia sigue acompañando tus mensajes. ♡";
    } catch (error) {
      status.textContent = "No se encontró el audio. Revisa assets/audio/noche-final.mp3.";
    }
  } else {
    finalAudio.pause();
    nightAudioToggle.textContent = "▶ Continuar canción";
    status.textContent = "La canción está en pausa.";
  }
});

function changeScene(scene) {
  if (!sceneCopy[scene]) return;

  // Al cambiar de momento, ninguna canción anterior debe quedarse sonando.
  stopSongCards();
  activeScene = scene;
  page.dataset.scene = scene;
  page.setAttribute("data-scene", scene);
  sceneButtons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.sceneButton === scene)));

  const [heading, description, eyebrow] = sceneCopy[scene];
  title.textContent = heading;
  subtitle.textContent = description;
  kicker.textContent = eyebrow;

  if (scene === "dawn" && !dawnPlayed) {
    // La animación de amanecer solo ocurre al entrar por primera vez desde la pantalla 3.
    dawnPlayed = true;
    page.classList.add("is-entering-dawn");
  } else {
    page.classList.remove("is-entering-dawn");
  }

  if (scene === "night") {
    enterNight();
    return;
  }

  stopKaraoke();
  if (rainParticles) rainParticles.pause();
  page.classList.remove("is-final-night");
  finalBlock.hidden = true;
  cards.forEach(card => { card.hidden = card.dataset.sceneCard !== scene; });
  status.textContent = "Elige una nubecita para escuchar su canción. ♡";
  animateSceneContent();
}

sceneButtons.forEach(button => button.addEventListener("click", () => changeScene(button.dataset.sceneButton)));

cards.forEach(card => {
  const infoButton = card.querySelector(".song-info-toggle");
  const infoPanel = card.querySelector(".song-info");
  if (infoButton && infoPanel) {
    const closeInfo = () => {
      infoButton.setAttribute("aria-expanded", "false");
      infoButton.setAttribute("aria-label", "Mostrar título y artista");
      infoButton.textContent = "‹";
      infoPanel.classList.remove("is-info-open");
      window.setTimeout(() => { if (!infoPanel.classList.contains("is-info-open")) infoPanel.hidden = true; }, 320);
    };
    infoButton.addEventListener("click", (event) => {
      event.stopPropagation();
      const isOpen = infoButton.getAttribute("aria-expanded") === "true";
      if (isOpen) {
        closeInfo();
      } else {
        // Solo una ficha abierta a la vez para mantener despejada la escena.
        cards.forEach(other => {
          const otherButton = other.querySelector(".song-info-toggle");
          const otherPanel = other.querySelector(".song-info");
          if (otherButton && otherPanel && other !== card) {
            otherButton.setAttribute("aria-expanded", "false");
            otherButton.setAttribute("aria-label", "Mostrar título y artista");
            otherButton.textContent = "›";
            otherPanel.classList.remove("is-info-open");
            window.setTimeout(() => { if (!otherPanel.classList.contains("is-info-open")) otherPanel.hidden = true; }, 320);
          }
        });
        infoPanel.hidden = false;
        infoButton.setAttribute("aria-expanded", "true");
        infoButton.setAttribute("aria-label", "Ocultar título y artista");
        infoButton.textContent = "›";
        requestAnimationFrame(() => infoPanel.classList.add("is-info-open"));
      }
    });
  }

  const button = card.querySelector(".song-play");
  const audio = card.querySelector("audio");
  button.addEventListener("click", async () => {
    if (activeSong === audio && !audio.paused) {
      audio.pause();
      button.classList.remove("is-playing");
      status.textContent = "Canción en pausa.";
      return;
    }
    stopSongCards();
    activeSong = audio;
    try {
      await audio.play();
      button.classList.add("is-playing");
      status.textContent = "♪ " + card.querySelector(".song-name").textContent;
    } catch (error) {
      status.textContent = "Coloca el archivo MP3 indicado en assets/audio para escuchar esta canción.";
    }
    audio.addEventListener("ended", () => button.classList.remove("is-playing"), { once: true });
  });
});

// Cerrar la ficha al tocar fuera de ella o pulsar Escape; el botón siempre queda accesible.
document.addEventListener("click", (event) => {
  if (event.target.closest(".song-cloud")) return;
  cards.forEach(card => {
    const toggle = card.querySelector(".song-info-toggle");
    const panel = card.querySelector(".song-info");
    if (toggle && panel) {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Mostrar título y artista");
      toggle.textContent = "›";
      toggle.setAttribute("aria-label", "Mostrar título y artista");
      panel.classList.remove("is-info-open");
      window.setTimeout(() => { if (!panel.classList.contains("is-info-open")) panel.hidden = true; }, 320);
    }
  });
});
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  cards.forEach(card => {
    const toggle = card.querySelector(".song-info-toggle");
    const panel = card.querySelector(".song-info");
    if (toggle && panel) {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Mostrar título y artista");
      toggle.textContent = "›";
      toggle.setAttribute("aria-label", "Mostrar título y artista");
      panel.classList.remove("is-info-open");
      window.setTimeout(() => { if (!panel.classList.contains("is-info-open")) panel.hidden = true; }, 320);
    }
  });
});

document.addEventListener("visibilitychange", () => {
  if (document.hidden && activeScene === "night") finalAudio.pause();
  else if (!document.hidden && activeScene === "night" && !finalAudio.ended) finalAudio.play().catch(() => {});
});

// La página comienza en Amanecer; el audio nocturno solo se solicita al pulsar Noche.
buildLivingLandscape();
changeScene("dawn");

// Entrada inicial y partículas: la lluvia se activa solo durante la escena nocturna.
if (motion && !reducedMotion) {
  motion.from(".music-heading", { opacity: 0, y: 18, duration: 0.9, ease: "power2.out" });
  motion.from(".music-period", { opacity: 0, y: 10, stagger: 0.09, duration: 0.55, ease: "power2.out" }, "-=0.45");
  motion.from(".song-cloud[data-scene-card=\"day\"]", { opacity: 0, y: 22, scale: 0.94, stagger: 0.14, duration: 0.7, ease: "back.out(1.2)" }, "-=0.2");
}
setupRainParticles();
