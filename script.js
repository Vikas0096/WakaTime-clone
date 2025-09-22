const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  menuToggle.classList.toggle("active"); // animates burger into cross
});












const svgWidth = 800;
const svgHeight = 250;
const barWidth = 15;
const numBars = Math.floor(svgWidth / barWidth);

function generateMountainHeights(maxHeight) {
  const heights = [];
  let current = Math.random() * maxHeight * 0.7; // start random height

  for (let i = 0; i < numBars; i++) {
    // step can be big or small (sometimes sharp changes)
    const step = (Math.random() - 0.5) * maxHeight * 0.25;

    // add randomness + smooth factor
    current += step;
    if (current < 10) current = 10;
    if (current > maxHeight) current = maxHeight;

    heights.push(current);
  }

  return heights;
}

const layerScales = {
  "layer-1": 220,
  "layer-2": 170,
  "layer-3": 120,
  "layer-4": 80
};

document.querySelectorAll("svg g").forEach(layer => {
  const maxHeight = layerScales[layer.classList.value];
  const heights = generateMountainHeights(maxHeight);

  heights.forEach((h, i) => {
    const scaled = (h / maxHeight) * svgHeight;
    const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");

    rect.setAttribute("x", i * barWidth);
    rect.setAttribute("y", svgHeight - scaled);
    rect.setAttribute("width", barWidth - 1);
    rect.setAttribute("height", scaled);

    // Different opacity per layer
    rect.setAttribute("fill", "rgba(255,255,255,0.1)");

    layer.appendChild(rect);
  });
});
