const grid = document.querySelector('#grid');
const colorSelector = document.querySelector('#colorSelector');
const drawButton = document.querySelector('#draw');
const eraserButton = document.querySelector('#eraser');
const clearButton = document.querySelector('#clear');
const sizeValue = document.querySelector('#sizeValue');

let gridSize = 16;
let selectedColor = colorSelector.value;
let activeTool = 'draw';
let pointerDown = false;

function createGrid() {
  grid.innerHTML = '';
  grid.style.gridTemplateColumns = `repeat(${gridSize}, 1fr)`;
  grid.style.gridTemplateRows = `repeat(${gridSize}, 1fr)`;

  for (let i = 0; i < gridSize * gridSize; i += 1) {
    const cell = document.createElement('div');
    cell.className = 'cell';
    cell.addEventListener('pointerdown', paintCell);
    cell.addEventListener('pointerenter', paintWhileDragging);
    grid.appendChild(cell);
  }
}

function paintCell(event) {
  event.preventDefault();
  pointerDown = true;
  paint(event.currentTarget);
}

function paintWhileDragging(event) {
  if (pointerDown) paint(event.currentTarget);
}

function paint(cell) {
  // Erasing is just painting with the grid's original white colour for now.
  cell.style.backgroundColor = activeTool === 'erase' ? '#ffffff' : selectedColor;
}

function selectTool(tool) {
  activeTool = tool;
  drawButton.classList.toggle('currentMode', tool === 'draw');
  eraserButton.classList.toggle('currentMode', tool === 'erase');
}

colorSelector.addEventListener('input', (event) => {
  selectedColor = event.target.value;
  selectTool('draw');
});

drawButton.addEventListener('click', () => selectTool('draw'));
eraserButton.addEventListener('click', () => selectTool('erase'));
clearButton.addEventListener('click', () => createGrid());

document.addEventListener('pointerup', () => { pointerDown = false; });
createGrid();
