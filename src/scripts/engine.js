const emojis = [
  "🐱", "🐱",
  "🦝", "🦝",
  "🦊", "🦊",
  "🐶", "🐶",
  "🐵", "🐵",
  "🦁", "🦁",
  "🐯", "🐯",
  "🐮", "🐮",
];

let openCards = [];

// Fisher-Yates Shuffle
function shuffle(array) {
  let currentIndex = array.length, randomIndex;
  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex], array[currentIndex]
    ];
  }
  return array;
}

let shuffledEmojis = shuffle([...emojis]);

// Create cards
for (let i = 0; i < shuffledEmojis.length; i++) {
  let card = document.createElement("div");
  card.className = "card";
  card.innerHTML = shuffledEmojis[i];
  card.onclick = handleCardClick;
  document.querySelector(".game-board").appendChild(card);
}

function handleCardClick() {
  if (this.classList.contains("open") || this.classList.contains("matched")) {
    return; // already opened or matched
  }

  if (openCards.length < 2) {
    this.classList.add("open");
    openCards.push(this);
  }

  if (openCards.length === 2) {
    setTimeout(checkMatch, 500);
  }
}

function checkMatch() {
  if (openCards[0].innerHTML === openCards[1].innerHTML) {
    openCards[0].classList.add("matched");
    openCards[1].classList.add("matched");
  } else {
    openCards[0].classList.remove("open");
    openCards[1].classList.remove("open");
  }

  openCards = [];

  if (document.querySelectorAll(".matched").length === emojis.length) {
    showWinMessage();
  }
}

function showWinMessage() {
  document.querySelector(".container").innerHTML = `
    <h2>🎉 Congratulations, you won!</h2>
    <button class="reset" onclick="window.location.reload()">Play Again</button>
  `;
}
