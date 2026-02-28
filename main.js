const gridContainer = document.querySelector(".square__grid__container");
const newGridBtn = document.querySelector(".new__grid__btn");

const initialNumberOfSquaresPerSide = 16;

// event delegation

gridContainer.addEventListener("mouseover", (e) => {
  const square = e.target.closest(".square");
  if (!square) return;
  square.style.backgroundColor = "black";
});

const generateSquares = (numberOfSquaresPerSide) => {
  const totalGridSquares = numberOfSquaresPerSide * numberOfSquaresPerSide;
  const squareSize = 100 / numberOfSquaresPerSide;

  for (let i = 0; i < totalGridSquares; i++) {
    const squareDiv = document.createElement("div");
    squareDiv.classList.add("square");
    squareDiv.style.flex = `0 0 ${squareSize}%`;
    squareDiv.style.height = `${squareSize}%`;
    gridContainer.appendChild(squareDiv);
  }
};

const genereateNewSquareGrid = () => {
  const numberOfSquaresPerSide = prompt(
    "Enter  number of squares per side for the new grid: ",
  );
  gridContainer.replaceChildren();
  generateSquares(parseInt(numberOfSquaresPerSide));
};

const createGrid = (numberOfSquaresPerSide) => {
  if (document.querySelector(".square")) {
    genereateNewSquareGrid();
  } else {
    generateSquares(numberOfSquaresPerSide);
  }
};

createGrid(initialNumberOfSquaresPerSide);
newGridBtn.addEventListener("click", createGrid);
