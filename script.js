const cells = [...document.querySelectorAll(".cell")];
const statusText = document.getElementById("status");
const turnGlyph = document.getElementById("turnGlyph");
const scoreXElement = document.getElementById("scoreX");
const scoreOElement = document.getElementById("scoreO");
const playerXCard = document.getElementById("playerXCard");
const playerOCard = document.getElementById("playerOCard");
const roundNumber = document.getElementById("roundNumber");
const resultOverlay = document.getElementById("resultOverlay");
const resultTitle = document.getElementById("resultTitle");
const resultMessage = document.getElementById("resultMessage");
const resultIcon = document.getElementById("resultIcon");

const winningCombinations = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

let board = Array(9).fill("");
let currentPlayer = "X";
let gameActive = true;
let scores = { X: 0, O: 0 };
let round = 1;

function updateTurnDisplay() {
  const isX = currentPlayer === "X";
  statusText.innerHTML = `<span class="status-pulse"></span> PLAYER ${isX ? "ONE" : "TWO"}'S TURN`;
  turnGlyph.textContent = currentPlayer;
  turnGlyph.style.color = isX ? "var(--cyan)" : "var(--pink)";
  playerXCard.classList.toggle("active", isX);
  playerOCard.classList.toggle("active", !isX);
}

function checkWinner() {
  for (const combination of winningCombinations) {
    const [a, b, c] = combination;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return combination;
    }
  }
  return null;
}

function finishRound(winningCells) {
  gameActive = false;
  winningCells.forEach(index => cells[index].classList.add("winner"));
  scores[currentPlayer]++;
  scoreXElement.textContent = scores.X;
  scoreOElement.textContent = scores.O;

  const playerName = currentPlayer === "X" ? "PLAYER ONE" : "PLAYER TWO";
  resultTitle.textContent = `${playerName} WINS`;
  resultTitle.style.color = currentPlayer === "X" ? "var(--cyan)" : "var(--pink)";
  resultIcon.textContent = currentPlayer;
  resultIcon.style.color = currentPlayer === "X" ? "var(--cyan)" : "var(--pink)";
  resultMessage.textContent = `${playerName} takes round ${String(round).padStart(2, "0")}.`;
  showResult();
}

function finishDraw() {
  gameActive = false;
  resultTitle.textContent = "IT'S A DRAW";
  resultTitle.style.color = "var(--text)";
  resultIcon.textContent = "＝";
  resultIcon.style.color = "var(--pink)";
  resultMessage.textContent = "No winner this time. The grid is yours again.";
  showResult();
}

function showResult() {
  resultOverlay.classList.add("show");
  resultOverlay.setAttribute("aria-hidden", "false");
}

function hideResult() {
  resultOverlay.classList.remove("show");
  resultOverlay.setAttribute("aria-hidden", "true");
}

function handleCellClick(event) {
  const cell = event.currentTarget;
  const index = Number(cell.dataset.index);
  if (!gameActive || board[index] !== "") return;

  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer.toLowerCase());
  cell.disabled = true;
  cell.setAttribute("aria-label", `${cell.getAttribute("aria-label")}, ${currentPlayer}`);

  const winningCells = checkWinner();
  if (winningCells) {
    finishRound(winningCells);
    return;
  }
  if (board.every(value => value !== "")) {
    finishDraw();
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  updateTurnDisplay();
}

function restartRound() {
  board = Array(9).fill("");
  currentPlayer = "X";
  gameActive = true;
  cells.forEach(cell => {
    cell.textContent = "";
    cell.disabled = false;
    cell.className = "cell";
    cell.setAttribute("aria-label", cell.dataset.index);
  });
  roundNumber.textContent = String(round).padStart(2, "0");
  hideResult();
  updateTurnDisplay();
}

function newGame() {
  scores = { X: 0, O: 0 };
  round = 1;
  scoreXElement.textContent = "0";
  scoreOElement.textContent = "0";
  restartRound();
}

function nextRound() {
  round++;
  restartRound();
}

cells.forEach(cell => cell.addEventListener("click", handleCellClick));
document.getElementById("restartBtn").addEventListener("click", restartRound);
document.getElementById("newGameBtn").addEventListener("click", newGame);
document.getElementById("nextRoundBtn").addEventListener("click", nextRound);

updateTurnDisplay();
