const cells = document.querySelectorAll(".cell");
const resetBtn = document.querySelector(".reset-btn");
const resetScoreBtn = document.querySelector(".reset-score");

const scoreXDisplay = document.getElementById("scoreX");
const scoreODisplay = document.getElementById("scoreO");

let currentPlayer = "X";
let gameActive = true;

// Load score from localStorage
let scoreX = localStorage.getItem("scoreX")
  ? parseInt(localStorage.getItem("scoreX"))
  : 0;
let scoreO = localStorage.getItem("scoreO")
  ? parseInt(localStorage.getItem("scoreO"))
  : 0;

scoreXDisplay.textContent = scoreX;
scoreODisplay.textContent = scoreO;

const winningCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

cells.forEach((cell, index) => {
  cell.addEventListener("click", () => {
    if (cell.textContent !== "" || !gameActive) return;

    cell.textContent = currentPlayer;

    if (checkWinner()) return;

    currentPlayer = currentPlayer === "X" ? "O" : "X";
  });
});

function checkWinner() {
  for (let combo of winningCombinations) {
    const [a, b, c] = combo;

    if (
      cells[a].textContent &&                   
      cells[a].textContent === cells[b].textContent &&
      cells[a].textContent === cells[c].textContent
    ) {
      alert(`Player ${cells[a].textContent} Wins!`);
      updateScore(cells[a].textContent);
      gameActive = false;
      return true;
    }
  }

  if ([...cells].every((cell) => cell.textContent !== "")) {
    alert("It's a Draw!");
    gameActive = false;
    return true;
  }

  return false;
}

function updateScore(winner) {
  if (winner === "X") {
    scoreX++;
    localStorage.setItem("scoreX", scoreX);
    scoreXDisplay.textContent = scoreX;
  } else {
    scoreO++;
    localStorage.setItem("scoreO", scoreO);
    scoreODisplay.textContent = scoreO;
  }
}

resetBtn.addEventListener("click", () => {
  cells.forEach((cell) => (cell.textContent = ""));
  currentPlayer = "X";
  gameActive = true;
});

resetScoreBtn.addEventListener("click", () => {
  scoreX = 0;
  scoreO = 0;
  localStorage.setItem("scoreX", 0);
  localStorage.setItem("scoreO", 0);
  scoreXDisplay.textContent = 0;
  scoreODisplay.textContent = 0;
});
