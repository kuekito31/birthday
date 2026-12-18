/* Decoración aleatoria y ligera de la pantalla final. */
(() => {
  const layer = document.getElementById("final-decor");
  if (!layer) return;
  const flowers = ["✿","❀","✾","❁","✽","❃"];
  const hearts = ["♡","♥","❤"];
  const sparkles = ["✧","✦","⋆","·"];
  const palettes = ["#e78fb4","#d98fb0","#b69acb","#e8a4a0","#a8cdb7","#e5bd83","#c9a6d7"];
  const random = (min,max) => Math.random() * (max-min) + min;
  const count = Math.min(76, Math.max(46, Math.round(window.innerWidth / 17)));
  for (let i=0; i<count; i++) {
    const roll = Math.random();
    const kind = roll < .43 ? "flower" : roll < .78 ? "heart" : "sparkle";
    const pool = kind === "flower" ? flowers : kind === "heart" ? hearts : sparkles;
    const item = document.createElement("span");
    item.className = "final-particle is-" + kind;
    item.textContent = pool[Math.floor(Math.random()*pool.length)];
    item.style.setProperty("--x", random(1,97) + "vw");
    item.style.setProperty("--y", random(2,96) + "vh");
    item.style.setProperty("--tone", palettes[Math.floor(Math.random()*palettes.length)]);
    item.style.setProperty("--size", random(kind === "flower" ? 17 : 13, kind === "flower" ? 36 : 31) + "px");
    item.style.setProperty("--alpha", random(.38,.82).toFixed(2));
    item.style.setProperty("--duration", random(4.5,9) + "s");
    item.style.setProperty("--delay", random(-9,0) + "s");
    item.style.setProperty("--drift", random(-18,18) + "px");
    item.style.setProperty("--tilt", random(-25,25) + "deg");
    layer.appendChild(item);
  }
})();
