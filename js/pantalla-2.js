// Flores decorativas que aparecen y desaparecen en posiciones aleatorias.
const flowerField = document.querySelector("#flower-particles");

if (flowerField && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const flowers = ["✿", "❀", "✽", "❁", "❃", "✾"];
  const colors = ["#e88bb5", "#bd9be7", "#83bea0", "#f0b6a0", "#e8c66f"];

  function createFlower() {
    const flower = document.createElement("span");
    const size = 18 + Math.random() * 30;

    flower.className = "flower-particle";
    flower.textContent = flowers[Math.floor(Math.random() * flowers.length)];
    flower.style.left = `${Math.random() * 92 + 4}%`;
    flower.style.top = `${Math.random() * 88 + 6}%`;
    flower.style.fontSize = `${size}px`;
    flower.style.color = colors[Math.floor(Math.random() * colors.length)];
    flower.style.setProperty("--flower-duration", `${3.5 + Math.random() * 3.5}s`);
    flower.style.setProperty("--flower-tilt", `${Math.random() * 70 - 35}deg`);
    flowerField.appendChild(flower);

    const lifetime = parseFloat(flower.style.getPropertyValue("--flower-duration")) * 1000;
    window.setTimeout(() => {
      flower.remove();
      window.setTimeout(createFlower, 250 + Math.random() * 900);
    }, lifetime);
  }

  for (let i = 0; i < 9; i += 1) {
    window.setTimeout(createFlower, Math.random() * 4500);
  }
}
