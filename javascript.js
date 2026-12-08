const grid = document.querySelector('#grid');
const sizeSlider = document.querySelector('#sizeSlider');
const sizeValue = document.querySelector('#sizeValue');
const colorSelector = document.querySelector('#colorSelector');

const toolButtons = {
  draw: document.querySelector('#draw'),
  erase: document.querySelector('#eraser'),
  light: document.querySelector('#lighten'),
  dark: document.querySelector('#darken'),
  rainbow: document.querySelector('#rainbow')
};

let size = Number(sizeSlider.value);
let color = colorSelector.value;
let mode = 'draw';
let drawing = false;

function createGrid() {
  grid.replaceChildren();
  grid.style.gridTemplateColumns = `repeat(${size}, 1fr)`;
  grid.style.gridTemplateRows = `repeat(${size}, 1fr)`;

  const cells = document.createDocumentFragment();
  for (let index = 0; index < size * size; index += 1) {
    const cell = document.createElement('div');
    cell.className = 'cell';
    cell.style.backgroundColor = '#ffffff';
    cell.addEventListener('pointerdown', (event) => {
      drawing = true;
      paint(event.currentTarget);
    });
    cell.addEventListener('pointerenter', (event) => {
      if (drawing) paint(event.currentTarget);
    });
    cells.appendChild(cell);
  }
  grid.appendChild(cells);
}

function changeBrightness(hex, amount) {
  const value = hex.replace('#', '');
  const channels = [0, 2, 4].map((start) => parseInt(value.slice(start, start + 2), 16));
  const adjusted = channels.map((channel) => Math.max(0, Math.min(255, channel + amount)));
  return `#${adjusted.map((channel) => channel.toString(16).padStart(2, '0')).join('')}`;
}

function rgbToHex(rgb) {
  const channels = rgb.match(/\d+/g).slice(0, 3).map(Number);
  return `#${channels.map((channel) => channel.toString(16).padStart(2, '0')).join('')}`;
}

function paint(cell) {
  const current = getComputedStyle(cell).backgroundColor;

  if (mode === 'erase') {
    cell.style.backgroundColor = '#ffffff';
  } else if (mode === 'rainbow') {
    cell.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 50%)`;
  } else if (mode === 'light' || mode === 'dark') {
    const step = mode === 'light' ? 20 : -20;
    cell.style.backgroundColor = changeBrightness(rgbToHex(current), step);
  } else {
    cell.style.backgroundColor = color;
  }
}

function setMode(nextMode) {
  mode = nextMode;
  Object.entries(toolButtons).forEach(([name, button]) => {
    button.classList.toggle('currentMode', name === mode);
  });
}

colorSelector.addEventListener('input', (event) => {
  color = event.target.value;
  setMode('draw');
});

toolButtons.draw.addEventListener('click', () => setMode('draw'));
toolButtons.erase.addEventListener('click', () => setMode('erase'));
toolButtons.light.addEventListener('click', () => setMode('light'));
toolButtons.dark.addEventListener('click', () => setMode('dark'));
toolButtons.rainbow.addEventListener('click', () => setMode('rainbow'));

sizeSlider.addEventListener('input', (event) => {
  size = Number(event.target.value);
  sizeValue.textContent = `${size} x ${size}`;
  createGrid();
});

document.querySelector('#clear').addEventListener('click', createGrid);
document.addEventListener('pointerup', () => { drawing = false; });
createGrid();
