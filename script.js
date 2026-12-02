const grid = document.getElementById("grid");
const movesEl = document.getElementById("moves");
const statusEl = document.getElementById("status");
const restartBtn = document.getElementById("restart-btn");

const icons = ["🚀", "🍕", "🎸", "🐱", "⚡", "🌵", "🎲", "💎"];
let cards = [];
let flippedCards = [];
let matchedCount = 0;
let moves = 0;
let lockBoard = false;

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function initGame() {
  grid.innerHTML = "";
  statusEl.textContent = "";
  flippedCards = [];
  matchedCount = 0;
  moves = 0;
  lockBoard = false;
  movesEl.textContent = moves;

  cards = shuffle([...icons, ...icons]);

  cards.forEach((icon) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.icon = icon;
    card.addEventListener("click", () => flipCard(card));
    grid.appendChild(card);
  });
}

function flipCard(card) {
  if (lockBoard || card.classList.contains("flipped") || card.classList.contains("matched")) {
    return;
  }

  card.classList.add("flipped");
  card.textContent = card.dataset.icon;
  flippedCards.push(card);

  if (flippedCards.length === 2) {
    moves++;
    movesEl.textContent = moves;
    checkMatch();
  }
}

function checkMatch() {
  const [first, second] = flippedCards;
  const isMatch = first.dataset.icon === second.dataset.icon;

  if (isMatch) {
    first.classList.add("matched");
    second.classList.add("matched");
    flippedCards = [];
    matchedCount += 2;

    if (matchedCount === cards.length) {
      statusEl.textContent = `You won in ${moves} moves!`;
    }
  } else {
    lockBoard = true;
    setTimeout(() => {
      first.classList.remove("flipped");
      second.classList.remove("flipped");
      first.textContent = "";
      second.textContent = "";
      flippedCards = [];
      lockBoard = false;
    }, 700);
  }
}

restartBtn.addEventListener("click", initGame);

initGame();
