const board = document.getElementById("board");
const revealsText = document.getElementById("reveals");
const timerText = document.getElementById("timer");
const messageText = document.getElementById("message");
const restartBtn = document.getElementById("restart");
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

const API_URL = "https://thie-ram-memory-game.onrender.com/api/cards";

let pairs = [];

let firstCard = null;
let secondCard = null;
let lockBoard = false;

let reveals = 0;
let matchedCount = 0;
let seconds = 0;

let timer = null;
let flipTimeout = null;
let confettiFrame = null;

// Shuffle cards randomly
function shuffle(list) {
  const shuffledList = list.slice();

  for (let i = shuffledList.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [shuffledList[i], shuffledList[j]] = [shuffledList[j], shuffledList[i]];
  }

  return shuffledList;
}

// Get cards from the Backend API
async function getCards() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Unable to retrieve cards from the API");
    }

    const cards = await response.json();

    if (!Array.isArray(cards) || cards.length < 2) {
      throw new Error("The API must return at least two cards");
    }

    return cards.map((card) => ({
      id: String(card.id),
      name: card.name,
      img: card.image_url,
    }));
  } catch (error) {
    console.error("Error loading cards:", error);

    board.innerHTML = "";
    messageText.textContent =
      "Unable to load cards. Please check that the server is running.";

    return [];
  }
}

// Create one card
function createCard(card) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "card";
  button.dataset.id = card.id;
  button.dataset.open = "false";

  const inner = document.createElement("span");
  inner.className = "card-inner";

  const front = document.createElement("span");
  front.className = "card-front";

  const back = document.createElement("span");
  back.className = "card-back";

  const image = document.createElement("img");
  image.src = card.img;
  image.alt = card.name;

  back.appendChild(image);

  inner.appendChild(front);
  inner.appendChild(back);

  button.appendChild(inner);

  button.addEventListener("click", () => handleClick(button));

  return button;
}

// Start or restart the game
function startGame() {
  if (pairs.length === 0) {
    return;
  }

  board.innerHTML = "";

  firstCard = null;
  secondCard = null;
  lockBoard = false;

  reveals = 0;
  matchedCount = 0;
  seconds = 0;

  revealsText.textContent = "0";
  timerText.textContent = "0";
  messageText.textContent = "";

  clearInterval(timer);
  clearTimeout(flipTimeout);

  timer = null;
  flipTimeout = null;

  stopConfetti();

  const deck = shuffle([...pairs, ...pairs]);

  deck.forEach((card) => {
    const newCard = createCard(card);
    board.appendChild(newCard);
  });
}

// Start the timer after the first click
function startTimer() {
  if (timer !== null) {
    return;
  }

  timer = setInterval(() => {
    seconds++;
    timerText.textContent = String(seconds);
  }, 1000);
}

// Handle a card click
function handleClick(card) {
  if (
    lockBoard ||
    card.dataset.open === "true" ||
    card.classList.contains("matched")
  ) {
    return;
  }

  startTimer();

  card.classList.add("open");
  card.dataset.open = "true";

  reveals++;
  revealsText.textContent = String(reveals);

  if (firstCard === null) {
    firstCard = card;
    return;
  }

  secondCard = card;
  checkMatch();
}

// Check if the two cards match
function checkMatch() {
  const isMatch = firstCard.dataset.id === secondCard.dataset.id;

  if (isMatch) {
    firstCard.classList.add("matched");
    secondCard.classList.add("matched");

    matchedCount += 2;

    resetTurn();
    checkWin();

    return;
  }

  lockBoard = true;

  flipTimeout = setTimeout(() => {
    firstCard.classList.remove("open");
    secondCard.classList.remove("open");

    firstCard.dataset.open = "false";
    secondCard.dataset.open = "false";

    resetTurn();
  }, 900);
}

// Reset the current turn
function resetTurn() {
  firstCard = null;
  secondCard = null;
  lockBoard = false;
  flipTimeout = null;
}

// Check if all cards have been matched
function checkWin() {
  if (matchedCount === pairs.length * 2) {
    clearInterval(timer);
    timer = null;

    messageText.textContent = `You won in ${seconds}s with ${reveals} reveals!`;

    launchConfetti();
  }
}

// Adjust canvas size
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

// Stop the confetti animation
function stopConfetti() {
  if (confettiFrame !== null) {
    cancelAnimationFrame(confettiFrame);
    confettiFrame = null;
  }

  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

// Launch confetti after winning
function launchConfetti() {
  resizeCanvas();

  const colors = [
    "#ef4444",
    "#f59e0b",
    "#10b981",
    "#3b82f6",
    "#8b5cf6",
    "#ec4899",
  ];

  const pieces = Array.from({ length: 120 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * canvas.height * 0.5,
    w: 6 + Math.random() * 6,
    h: 10 + Math.random() * 8,
    vy: 2 + Math.random() * 4,
    vx: -2 + Math.random() * 4,
    angle: Math.random() * Math.PI * 2,
    spin: -0.15 + Math.random() * 0.3,
    color: colors[Math.floor(Math.random() * colors.length)],
  }));

  let ticks = 0;

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    pieces.forEach((piece) => {
      piece.x += piece.vx;
      piece.y += piece.vy;
      piece.angle += piece.spin;

      ctx.save();
      ctx.translate(piece.x, piece.y);
      ctx.rotate(piece.angle);
      ctx.fillStyle = piece.color;
      ctx.fillRect(-piece.w / 2, -piece.h / 2, piece.w, piece.h);
      ctx.restore();
    });

    ticks++;

    if (ticks < 240) {
      confettiFrame = requestAnimationFrame(draw);
    } else {
      stopConfetti();
    }
  }

  draw();
}

// Event listeners
window.addEventListener("resize", resizeCanvas);
restartBtn.addEventListener("click", startGame);

// Load cards and start the game
async function initializeGame() {
  pairs = await getCards();

  if (pairs.length > 0) {
    startGame();
  }
}

initializeGame();
