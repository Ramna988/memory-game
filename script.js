const board = document.getElementById("board");
const revealsText = document.getElementById("reveals");
const timerText = document.getElementById("timer");
const messageText = document.getElementById("message");
const restartBtn = document.getElementById("restart");
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

// 6 unique images -> doubled to 12 cards for a 4x3 grid
const pairs = [
  { id: "cat", name: "Cat", img: "images/cat.jpg" },
  { id: "dog", name: "Dog", img: "images/dog.jpg" },
  { id: "goat", name: "Goat", img: "images/goat.jpg" },
  { id: "hourglass", name: "Hourglass", img: "images/hourglass.jpg" },
  { id: "sleepingface", name: "Sleeping Face", img: "images/sleepingface.jpg" },
  { id: "swan", name: "Swan", img: "images/swan.jpg" },
];

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let reveals = 0;
let matchedCount = 0;
let seconds = 0;
let timer = null;
let confettiFrame = null;

function shuffle(list) {
  const arr = list.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;
  }
  return arr;
}

function startGame() {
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
  stopConfetti();

  clearInterval(timer);
  timer = null;

  const deck = shuffle([...pairs, ...pairs]);

  deck.forEach((card) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "card";
    btn.dataset.id = card.id;
    btn.dataset.open = "false";

    const img = document.createElement("img");
    img.src = card.img;
    img.alt = card.name;

    const cover = document.createElement("span");
    cover.className = "cover";

    btn.appendChild(img);
    btn.appendChild(cover);
    btn.addEventListener("click", () => handleClick(btn));
    board.appendChild(btn);
  });
}

function handleClick(card) {
  if (
    lockBoard ||
    card.dataset.open === "true" ||
    card.classList.contains("matched")
  ) {
    return;
  }

  if (!timer) {
    timer = setInterval(() => {
      seconds++;
      timerText.textContent = String(seconds);
    }, 1000);
  }

  card.classList.add("open");
  card.dataset.open = "true";
  reveals++;
  revealsText.textContent = String(reveals);

  if (!firstCard) {
    firstCard = card;
    return;
  }

  secondCard = card;
  checkMatch();
}

function checkMatch() {
  if (firstCard.dataset.id === secondCard.dataset.id) {
    firstCard.classList.add("matched");
    secondCard.classList.add("matched");
    matchedCount += 2;
    firstCard = null;
    secondCard = null;
    checkWin();
    return;
  }

  lockBoard = true;
  setTimeout(() => {
    firstCard.classList.remove("open");
    secondCard.classList.remove("open");
    firstCard.dataset.open = "false";
    secondCard.dataset.open = "false";
    firstCard = null;
    secondCard = null;
    lockBoard = false;
  }, 900);
}

function checkWin() {
  if (matchedCount === 12) {
    clearInterval(timer);
    timer = null;
    messageText.textContent = `You won in ${seconds}s with ${reveals} reveals!`;
    launchConfetti();
  }
}

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function stopConfetti() {
  if (confettiFrame) {
    cancelAnimationFrame(confettiFrame);
    confettiFrame = null;
  }
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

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
    pieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.angle += p.spin;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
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

window.addEventListener("resize", resizeCanvas);
restartBtn.addEventListener("click", startGame);
startGame();
