const gridContainer = document.querySelector(".square__grid__container");
const newGridBtn = document.querySelector(".new__grid__btn");

const DEFAULT_GRID_SIZE = 16;
const MAX_GRID_SIZE = 100;

// event delegation
gridContainer.addEventListener("mouseover", (e) => {
  const square = e.target.closest(".square");
  if (!square) return;
  square.style.backgroundColor = "black";
});

const createGrid = (gridSize) => {
  const fragment = document.createDocumentFragment();

  const totalGridSquares = gridSize * gridSize;
  const squareSize = 100 / gridSize;

  for (let i = 0; i < totalGridSquares; i++) {
    const squareDiv = document.createElement("div");
    squareDiv.classList.add("square");
    squareDiv.style.flex = `0 0 ${squareSize}%`;
    squareDiv.style.height = `${squareSize}%`;
    fragment.appendChild(squareDiv);
  }
  gridContainer.replaceChildren(fragment);
};

const promptForGridSize = () => {
  const userInput = prompt(
    `Enter number of squares per side 1 - ${MAX_GRID_SIZE}: `,
  );
  const size = Number(userInput);

  if (!Number.isInteger(size) || size < 1 || size > MAX_GRID_SIZE) {
    alert("Please enter a valid number between 1 and 100");
    return null;
  }

  return size;
};

const handleNewGridClick = () => {
  const size = promptForGridSize();
  createGrid(size);
};

createGrid(DEFAULT_GRID_SIZE);
newGridBtn.addEventListener("click", handleNewGridClick);
