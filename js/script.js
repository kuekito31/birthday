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
