const gridSquaresContainer = document.querySelector(".square__grid__container");
const newGridBtn = document.querySelector(".new__grid__btn");

let rows = 16;
let cols = 16;
let totalGridSquares = rows * cols;

const handleMouseEnter = (e) => {
  e.target.style.backgroundColor = "black";
};

const setupSquareHoverListeners = () => {
  const squares = document.querySelectorAll(".square");

  squares.forEach((square) => {
    square.addEventListener("mouseenter", handleMouseEnter);
  });
};

const generateSquares = () => {
  for (let i = 0; i < totalGridSquares; i++) {
    const squareDiv = document.createElement("div");
    squareDiv.classList.add("square");
    gridSquaresContainer.appendChild(squareDiv);
  }
  setupSquareHoverListeners();
};

const createGridSquares = () => {
  if (document.querySelector(".square")) {
    gridSquaresContainer.innerHTML = "";
    generateSquares();
  } else {
    generateSquares();
  }
};

createGridSquares();
newGridBtn.addEventListener("click", createGridSquares);
