let board = Array(9).fill(null);
let current = 'X';
let gameOver = false;
let scores = { X: 0, O: 0 };

const wins = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

function handleClick(el) {
  const i = parseInt(el.id);
  if (gameOver || board[i]) return;

  board[i] = current;
  el.textContent = current;
  el.classList.add('taken', current === 'X' ? 'x' : 'o');

  const winLine = checkWin();
  if (winLine) {
    gameOver = true;
    scores[current]++;
    document.getElementById('score-' + current.toLowerCase()).textContent = scores[current];
    winLine.forEach(idx => document.getElementById(String(idx)).classList.add('win'));
    setStatus(`PLAYER ${current} WINS!`);
  } else if (board.every(Boolean)) {
    gameOver = true;
    setStatus('DRAW GAME!');
  } else {
    current = current === 'X' ? 'O' : 'X';
    setStatus(`PLAYER ${current} TURN`);
  }
}

function checkWin() {
  for (const [a, b, c] of wins) {
    if (board[a] && board[a] === board[b] && board[b] === board[c]) return [a, b, c];
  }
  return null;
}

function setStatus(msg) {
  document.getElementById('status').textContent = msg;
}

function resetGame() {
  board = Array(9).fill(null);
  current = 'X';
  gameOver = false;
  for (let i = 0; i < 9; i++) {
    const cell = document.getElementById(String(i));
    cell.textContent = '';
    cell.className = 'col';
  }
  setStatus('PLAYER X TURN');
}

if (winLine) {
  gameOver = true;
  scores[current]++;
  document.getElementById('score-' + current.toLowerCase()).textContent = scores[current];
  winLine.forEach(idx => document.getElementById(String(idx)).classList.add('win'));
  setStatus(`PLAYER ${current} WINS!`);

  setTimeout(() => resetGame(), 2000); // ← add this line
} else if (board.every(Boolean)) {
  gameOver = true;
  setStatus('DRAW GAME!');

  setTimeout(() => resetGame(), 2000); // ← add here too
}
