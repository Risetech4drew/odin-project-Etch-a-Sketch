const gridSquaresContainer = document.querySelector(".square__grid__container");
const newGridBtn = document.querySelector(".new__grid__btn");

const initialNumberOfSquaresPerSide = 16;

const handleMouseEnter = (e) => {
  e.target.style.backgroundColor = "black";
};

const setupSquareHoverListeners = () => {
  const squares = document.querySelectorAll(".square");

  squares.forEach((square) => {
    square.addEventListener("mouseenter", handleMouseEnter);
  });
};

const generateSquares = (numberOfSquaresPerSide) => {
  const totalGridSquares = numberOfSquaresPerSide * numberOfSquaresPerSide;
  const squareSize = 100 / numberOfSquaresPerSide;

  for (let i = 0; i < totalGridSquares; i++) {
    const squareDiv = document.createElement("div");
    squareDiv.classList.add("square");
    squareDiv.style.flex = `0 0 ${squareSize}%`;
    squareDiv.style.height = `${squareSize}%`;
    gridSquaresContainer.appendChild(squareDiv);
  }
  setupSquareHoverListeners();
};

const genereateNewSquareGrid = () => {
  const numberOfSquaresPerSide = prompt(
    "Enter  number of squares per side for the new grid: ",
  );
  gridSquaresContainer.innerHTML = "";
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
