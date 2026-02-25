const gridSquaresContainer = document.querySelector(
  ".grid__squares__container",
);

let rows = 16;
let cols = 16;
let totalGridCells = rows * cols;

const handleMouseEnter = (e) => {
  e.target.style.backgroundColor = "black";
};

const handleMouseLeave = () => {
  console.log("mouse has left");
};

const createGridSquares = () => {
  for (let i = 0; i < totalGridCells; i++) {
    const gridSquare = document.createElement("div");
    gridSquare.classList.add("square");
    gridSquaresContainer.appendChild(gridSquare);
  }
};

createGridSquares();

const squares = document.querySelectorAll(".square");

squares.forEach((square) => {
  square.addEventListener("mouseenter", handleMouseEnter);
});

// squares.forEach((square) => {
//   square.addEventListener("mouseleave", handleMouseLeave);
// });
