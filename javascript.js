const grid = document.querySelector('#grid');
const sizeSlider = document.querySelector('#sizeSlider');
const sizeValue = document.querySelector('#sizeValue');
const colorSelector = document.querySelector('#colorSelector');
const tools = {
  draw: document.querySelector('#draw'),
  erase: document.querySelector('#eraser'),
  rainbow: document.querySelector('#rainbow')
};

let gridSize = Number(sizeSlider.value);
let color = colorSelector.value;
let mode = 'draw';
let isDrawing = false;

function createGrid() {
  grid.replaceChildren();
  grid.style.gridTemplateColumns = `repeat(${gridSize}, 1fr)`;
  grid.style.gridTemplateRows = `repeat(${gridSize}, 1fr)`;

  const fragment = document.createDocumentFragment();
  for (let i = 0; i < gridSize ** 2; i += 1) {
    const cell = document.createElement('div');
    cell.className = 'cell';
    cell.addEventListener('pointerdown', (event) => {
      isDrawing = true;
      paint(event.currentTarget);
    });
    cell.addEventListener('pointerenter', (event) => {
      if (isDrawing) paint(event.currentTarget);
    });
    fragment.appendChild(cell);
  }
  grid.appendChild(fragment);
}

function paint(cell) {
  if (mode === 'erase') {
    cell.style.backgroundColor = '#ffffff';
  } else if (mode === 'rainbow') {
    // Pick a fresh hue for every square to keep the effect lively.
    cell.style.backgroundColor = `hsl(${Math.floor(Math.random() * 360)}, 100%, 50%)`;
  } else {
    cell.style.backgroundColor = color;
  }
}

function setMode(nextMode) {
  mode = nextMode;
  Object.entries(tools).forEach(([name, button]) => {
    button.classList.toggle('currentMode', name === mode);
  });
}

colorSelector.addEventListener('input', (event) => {
  color = event.target.value;
  setMode('draw');
});

tools.draw.addEventListener('click', () => setMode('draw'));
tools.erase.addEventListener('click', () => setMode('erase'));
tools.rainbow.addEventListener('click', () => setMode('rainbow'));

sizeSlider.addEventListener('input', (event) => {
  gridSize = Number(event.target.value);
  sizeValue.textContent = `${gridSize} x ${gridSize}`;
  createGrid();
});

document.querySelector('#clear').addEventListener('click', createGrid);
document.addEventListener('pointerup', () => { isDrawing = false; });
createGrid();
