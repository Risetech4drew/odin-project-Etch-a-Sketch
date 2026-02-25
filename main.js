const gridSquaresContainer = document.querySelector(
  ".grid__squares__container",
);

let rows = 16;
let cols = 16;
let totalGridCells = rows * cols;

const createGridSquares = () => {
  for (let i = 0; i < totalGridCells; i++) {
    const gridSquare = document.createElement("div");
    gridSquare.classList.add("square");
    gridSquaresContainer.appendChild(gridSquare);
  }
};

createGridSquares();
