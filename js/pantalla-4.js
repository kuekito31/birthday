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
  dawn: ["Cada mañana despierto feliz por ti", "Eres la luz que ilumina mis días", ""],
  day: ["En el día no te saco de mi mente", "Por el día solo espero por ti y en volver a estar contigo ♡", ""],
  sunset: ["En la tarde me desespero", "Al atardecer... espero con ansias nuestro reencuentro", ""],
  night: ["La noche es dificil sin ti", "Esta última parte es solamente para ti.", ""]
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
  { text: "Todas las canciones linda me recuerdan a ti", duration: 6500 },
  { text: "No hay nada mas hermoso que estar contigo todos los días", duration: 6500 },
  { text: "Y sí... No soy perfecto, tengo muchas cosas que posiblemente no te gustan", duration: 7000 },
  { text: "Pero... creeme que trato mucho de mejorar por ti", duration: 7000 },
  { text: "Te amo muchisimo... más que nada en el mundo", duration: 7500 },
  { text: "Y en verdad espero hacerte muy feliz hoy, mañana y siempre", duration: 7500 },
  { text: "Que el amor que tengo para ti calme todo tu dolor...", duration: 7500 },
  { text: "Y que recuerdes quien eres, lo mucho que importas y todo lo valioso de ti", duration: 7500 },
  { text: "No se que depara el futuro... pero...", duration: 7500 },
  { text: "Espero poder seguir compartiendo lindos momentos contigo ♡", duration: 8000 },
  { text: "Y poder seguir siendo muy amado por ti ♡", duration: 8000 },
  { text: "Te amo como no tienes idea... y te eligo a ti... y solo a ti", duration: 8000 },
  { text: "Aquí y en todos los universos te eligo a ti...", duration: 8000 },
  { text: "Feliz cumpleaños mi amor y sonrie.. me gusta verte feliz ♡", duration: 8000 }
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

  // Una sola franja continua: los elementos comparten el mismo horizonte.
  const track = document.createElement("div");
  track.className = "travel-track travel-single";
  track.style.setProperty("--travel-duration", "42s");

  function makePanel(index) {
    const panel = document.createElement("div");
    panel.className = "travel-panel";
    panel.dataset.panel = String(index);
    track.appendChild(panel);
    return panel;
  }

  function addMountainRange(panel) {
    const range = document.createElement("div");
    range.className = "travel-mountain-range";
    const count = 3 + Math.floor(Math.random() * 4);
    for (let i = 0; i < count; i++) {
      const mountain = document.createElement("span");
      mountain.className = "random-mountain";
      mountain.style.left = (i * (100 / count) + Math.random() * 7) + "%";
      mountain.style.setProperty("--mountain-size", (120 + Math.random() * 180) + "px");
      mountain.style.setProperty("--mountain-height", (65 + Math.random() * 95) + "px");
      range.appendChild(mountain);
    }
    panel.appendChild(range);
    if (Math.random() > .25) {
      const lake = document.createElement("span");
      lake.className = "random-lake";
      lake.style.left = (12 + Math.random() * 70) + "%";
      lake.style.width = (110 + Math.random() * 170) + "px";
      panel.appendChild(lake);
    }
  }

  function addTrees(panel, count) {
    for (let i = 0; i < count; i++) {
      const depth = Math.random();
      const tree = document.createElement("span");
      tree.className = "random-tree";
      tree.style.left = (2 + Math.random() * 96) + "%";
      tree.style.setProperty("--tree-depth", depth.toFixed(2));
      // Cerca del horizonte: pequeño y asentado arriba. En primer plano: enorme.
      tree.style.setProperty("--tree-size", (22 + depth * 92) + "px");
      tree.style.setProperty("--tree-tall", (35 + depth * 132) + "px");
      tree.style.bottom = (32.5 + (Math.random() * 1.5 - 0.75)) + "%";
      tree.style.zIndex = String(2 + Math.round(depth * 5));
      panel.appendChild(tree);
    }
  }

  function addFlowers(layer, count) {
    const symbols = ["✿", "❀", "✾", "❁", "✽"];
    for (let i = 0; i < count; i++) {
      const flower = document.createElement("span");
      flower.className = "random-flower";
      flower.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      // Cada flor cruza todo el paisaje a una altura aleatoria del suelo.
      flower.style.left = "0";
      flower.style.top = (64 + Math.random() * 34) + "%";
      flower.style.setProperty("--flower-size", (10 + Math.random() * 19) + "px");
      flower.style.setProperty("--flower-duration", (14 + Math.random() * 16) + "s");
      flower.style.animationDirection = "normal";
      flower.style.animationDelay = (-Math.random() * 24) + "s";
      layer.appendChild(flower);
    }
  }

  function addGround(panel) {
    const ground = document.createElement("div");
    ground.className = "travel-ground";
    ground.innerHTML = '<span></span><span></span><span></span><span></span><span></span><span></span>';
    panel.appendChild(ground);
  }

  for (let i = 0; i < 2; i++) {
    const panel = makePanel(i);
    addMountainRange(panel);
    addGround(panel); // El suelo tapa la base de las montañas.
    addTrees(panel, 10 + Math.floor(Math.random() * 7)); // Los árboles quedan delante del suelo.
  }

  scenery.appendChild(track);

  // Flores distribuidas por toda la franja del suelo, con movimiento suave.
  const flowerLayer = document.createElement("div");
  flowerLayer.className = "random-flower-layer";
  addFlowers(flowerLayer, 58 + Math.floor(Math.random() * 19));
  scenery.appendChild(flowerLayer);

  const cloudLayer = document.createElement("div");
  cloudLayer.className = "random-cloud-layer";
  for (let i = 0; i < 5; i++) {
    const cloud = document.createElement("span");
    cloud.className = "random-cloud random-cloud--" + (i % 3 + 1);
    cloud.style.top = (8 + Math.random() * 34) + "%";
    cloud.style.setProperty("--cloud-scale", (0.55 + Math.random() * 0.7).toFixed(2));
    cloud.style.setProperty("--cloud-duration", (38 + Math.random() * 38) + "s");
    cloud.style.animationDelay = (-Math.random() * 42) + "s";
    cloudLayer.appendChild(cloud);
  }
  scenery.appendChild(cloudLayer);

  // Pajaritos que cruzan el cielo en trayectorias y alturas aleatorias.
  const birdLayer = document.createElement("div");
  birdLayer.className = "random-bird-layer";
  for (let i = 0; i < 9; i++) {
    const bird = document.createElement("span");
    bird.className = "random-bird";
    bird.textContent = "⌃";
    bird.style.top = (10 + Math.random() * 42) + "%";
    bird.style.setProperty("--bird-size", (13 + Math.random() * 13) + "px");
    bird.style.setProperty("--bird-duration", (22 + Math.random() * 28) + "s");
    bird.style.setProperty("--bird-opacity", (0.42 + Math.random() * 0.42).toFixed(2));
    bird.style.animationDelay = (-Math.random() * 48) + "s";
    bird.style.setProperty("--bird-tilt", (Math.random() * 24 - 12) + "deg");
    birdLayer.appendChild(bird);
  }
  scenery.appendChild(birdLayer);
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
  if (nightAudioToggle) nightAudioToggle.textContent = "▶ Reproducir canción";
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
  finalAudio.pause();
  finalAudio.currentTime = 0;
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
  status.textContent = "Te amo... ♡";

  playback.then(() => {
    nightAudioToggle.textContent = "Ⅱ Pausar canción";
    status.textContent = "La lluvia moja, pero mas me mojo al verte bb. ♡";
  }).catch(() => {
    nightAudioToggle.textContent = "▶ Reproducir canción";
    status.textContent = "No se pudo reproducir assets/audio/noche-1.mp3. Revisa que el archivo exista.";
  });
}

nightAudioToggle.addEventListener("click", async () => {
  if (finalAudio.paused) {
    try {
      await finalAudio.play();
      nightAudioToggle.textContent = "Ⅱ Pausar canción";
      status.textContent = "La lluvia moja, pero mas me mojo al verte bb. ♡";
    } catch (error) {
      status.textContent = "No se encontró el audio. Revisa assets/audio/noche-1.mp3.";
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
  // Si se cambia a otra pestaña, la canción nocturna se detiene y no se reanuda sola.
  if (document.hidden && activeScene === "night") stopKaraoke();
});

// También detener el audio si se abandona o se recarga esta pantalla.
window.addEventListener("pagehide", stopKaraoke);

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
