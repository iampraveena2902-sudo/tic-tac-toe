let board = document.getElementById("board");
let statusText = document.getElementById("status");

let cells = Array(9).fill("");
let currentPlayer = "X";
let gameActive = false;

let playerNames = {
  X: "Player X",
  O: "Player O"
};

const winPatterns = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

function startGame() {
  let nameX = document.getElementById("playerX").value || "Player X";
  let nameO = document.getElementById("playerO").value || "Player O";

  playerNames.X = nameX;
  playerNames.O = nameO;

  gameActive = true;
  resetGame();
}

function createBoard() {
  board.innerHTML = "";

  cells.forEach((_, i) => {
    let cell = document.createElement("div");
    cell.className = "cell";
    cell.onclick = () => makeMove(i);
    board.appendChild(cell);
  });
}

function makeMove(index) {
  if (!gameActive || cells[index] !== "") return;

  cells[index] = currentPlayer;
  render();

  if (checkWin()) {
    statusText.textContent = `${playerNames[currentPlayer]} Wins! 🎉`;
    gameActive = false;
    return;
  }

  if (!cells.includes("")) {
    statusText.textContent = "It's a Tie! 🤝";
    gameActive = false;
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.textContent = `${playerNames[currentPlayer]}'s Turn`;
}

function render() {
  document.querySelectorAll(".cell").forEach((cell, i) => {
    cell.textContent = cells[i];
  });
}

function checkWin() {
  return winPatterns.some(pattern =>
    pattern.every(i => cells[i] === currentPlayer)
  );
}

function resetGame() {
  cells.fill("");
  currentPlayer = "X";
  gameActive = true;

  createBoard();
  render();

  statusText.textContent = `${playerNames[currentPlayer]}'s Turn`;
}

createBoard();
