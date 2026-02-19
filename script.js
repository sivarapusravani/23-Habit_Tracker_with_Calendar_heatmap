const grid = document.getElementById("grid");
const resetBtn = document.getElementById("resetBtn");

const TOTAL_DAYS = 70; // 10-week heatmap

// Load saved data or empty object
let heatmapData = JSON.parse(localStorage.getItem("habitHeatmap")) || {};

/* Render grid */
function renderGrid() {
  grid.innerHTML = "";

  for (let day = 1; day <= TOTAL_DAYS; day++) {
    const cell = document.createElement("div");
    cell.classList.add("cell");

    const level = heatmapData[day] || 0;
    if (level > 0) {
      cell.classList.add(`level-${Math.min(level, 4)}`);
    }

    cell.addEventListener("click", () => toggleDay(day));

    grid.appendChild(cell);
  }
}

/* Toggle intensity */
function toggleDay(day) {
  heatmapData[day] = (heatmapData[day] || 0) + 1;

  // cycle back after level 4
  if (heatmapData[day] > 4) {
    heatmapData[day] = 0;
  }

  saveData();
  renderGrid();
}

/* Save to localStorage */
function saveData() {
  localStorage.setItem("habitHeatmap", JSON.stringify(heatmapData));
}

/* Reset button */
resetBtn.addEventListener("click", () => {
  heatmapData = {};
  saveData();
  renderGrid();
});

/* Initial render */
renderGrid();