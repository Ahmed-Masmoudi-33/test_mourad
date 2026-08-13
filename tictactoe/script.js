/* Pure game module (no DOM) */

const WIN_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

function createGameState() {
  return {
    board: Array(9).fill(null),
    currentPlayer: "X",
    status: "playing",
    winningLine: null,
  };
}

function isValidMove(state, index) {
  if (state.status !== "playing") return false;
  if (index < 0 || index > 8) return false;
  return state.board[index] === null;
}

function getWinner(board) {
  for (const [a, b, c] of WIN_LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return null;
}

function getWinningLine(board) {
  for (const line of WIN_LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return line;
    }
  }
  return null;
}

function isBoardFull(board) {
  return board.every((cell) => cell !== null);
}

function applyMove(state, index) {
  if (!isValidMove(state, index)) {
    return state;
  }

  const board = state.board.slice();
  board[index] = state.currentPlayer;

  const winner = getWinner(board);
  if (winner) {
    return {
      board,
      currentPlayer: state.currentPlayer,
      status: "won",
      winningLine: getWinningLine(board),
      winner,
    };
  }

  if (isBoardFull(board)) {
    return {
      board,
      currentPlayer: state.currentPlayer,
      status: "draw",
      winningLine: null,
    };
  }

  return {
    board,
    currentPlayer: state.currentPlayer === "X" ? "O" : "X",
    status: "playing",
    winningLine: null,
  };
}

/* Session scores and DOM controller */

const scores = { xWins: 0, oWins: 0, draws: 0 };
let gameState = createGameState();

const boardEl = document.getElementById("board");
const statusEl = document.getElementById("status-text");
const scoreXEl = document.getElementById("score-x");
const scoreOEl = document.getElementById("score-o");
const scoreDrawsEl = document.getElementById("score-draws");
const newGameBtn = document.getElementById("new-game-btn");
const resetScoreBtn = document.getElementById("reset-score-btn");

function cellLabel(index, value) {
  const position = index + 1;
  if (value) {
    return `Cell ${position}, ${value}`;
  }
  return `Cell ${position}, empty`;
}

function statusMessage(state) {
  if (state.status === "won") {
    return `Player ${state.winner} wins!`;
  }
  if (state.status === "draw") {
    return "It's a draw!";
  }
  return `Player ${state.currentPlayer}'s turn`;
}

function updateScoresDisplay() {
  scoreXEl.textContent = String(scores.xWins);
  scoreOEl.textContent = String(scores.oWins);
  scoreDrawsEl.textContent = String(scores.draws);
}

function handleRoundEnd(state) {
  if (state.status === "won") {
    if (state.winner === "X") scores.xWins += 1;
    else scores.oWins += 1;
  } else if (state.status === "draw") {
    scores.draws += 1;
  }
  updateScoresDisplay();
}

function renderBoard() {
  boardEl.innerHTML = "";
  const locked = gameState.status !== "playing";

  gameState.board.forEach((value, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cell";
    btn.dataset.index = String(index);
    btn.setAttribute("role", "gridcell");
    btn.setAttribute("aria-label", cellLabel(index, value));

    if (value) {
      btn.textContent = value;
      btn.classList.add(value.toLowerCase());
    }

    if (gameState.winningLine && gameState.winningLine.includes(index)) {
      btn.classList.add("winning-cell");
    }

    if (locked || value !== null) {
      btn.disabled = true;
    }

    btn.addEventListener("click", () => onCellClick(index));
    btn.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onCellClick(index);
      }
    });

    boardEl.appendChild(btn);
  });
}

function renderStatus() {
  statusEl.textContent = statusMessage(gameState);
}

function render() {
  renderBoard();
  renderStatus();
}

function onCellClick(index) {
  const prevStatus = gameState.status;
  gameState = applyMove(gameState, index);

  if (prevStatus === "playing" && gameState.status !== "playing") {
    handleRoundEnd(gameState);
  }

  render();
}

function startNewGame() {
  gameState = createGameState();
  render();
}

function resetScores() {
  scores.xWins = 0;
  scores.oWins = 0;
  scores.draws = 0;
  updateScoresDisplay();
  startNewGame();
}

newGameBtn.addEventListener("click", startNewGame);
resetScoreBtn.addEventListener("click", resetScores);

updateScoresDisplay();
render();
