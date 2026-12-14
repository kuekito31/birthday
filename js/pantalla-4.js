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

// Mensajes originales, no letras de canciones. Cambia el texto y la duración de cada uno.
const nightMessages = [
  { text: "Hay personas que llegan y, sin hacer ruido, vuelven más bonito el mundo.", duration: 6500 },
  { text: "A veces una canción empieza a sonar... y de alguna manera termina recordándome a ti.", duration: 6500 },
  { text: "Ojalá pudieras verte con un poquito de los ojos con los que te ven quienes te quieren.", duration: 7000 },
  { text: "Porque tienes esa forma tan tuya de hacer especiales hasta los momentos más sencillos.", duration: 7000 },
  { text: "Y si algún día la noche se siente demasiado larga, recuerda que también mereces cosas bonitas.", duration: 7500 },
  { text: "Feliz cumpleaños, Meri. Que nunca te falten motivos para volver a sonreír. ♡", duration: 8000 }
];

let activeScene = "day";
let activeSong = null;
let karaokeTimer = null;
let karaokeIndex = 0;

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
  finalBlock.hidden = false;
  karaokeIndex = 0;
  showNightMessage();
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
  activeScene = scene;
  page.dataset.scene = scene;
  sceneButtons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.sceneButton === scene)));

  const [heading, description, eyebrow] = sceneCopy[scene];
  title.textContent = heading;
  subtitle.textContent = description;
  kicker.textContent = eyebrow;

  if (scene === "night") {
    enterNight();
    return;
  }

  stopKaraoke();
  page.classList.remove("is-final-night");
  finalBlock.hidden = true;
  cards.forEach(card => { card.hidden = card.dataset.sceneCard !== scene; });
  status.textContent = "Elige una nubecita para escuchar su canción. ♡";
}

sceneButtons.forEach(button => button.addEventListener("click", () => changeScene(button.dataset.sceneButton)));

cards.forEach(card => {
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

document.addEventListener("visibilitychange", () => {
  if (document.hidden && activeScene === "night") finalAudio.pause();
  else if (!document.hidden && activeScene === "night" && !finalAudio.ended) finalAudio.play().catch(() => {});
});

// Al abrir la página se muestra el día; la música nocturna empieza únicamente al pulsar Noche.
cards.forEach(card => { card.hidden = card.dataset.sceneCard !== "day"; });
