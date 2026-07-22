var ALL_IMAGES = [
    "img/animal-face_PP1NWE5XWK.jpg",
    "img/images (1).jpeg",
    "img/images (2).jpeg",
    "img/images (3).jpeg",
    "img/images (4).jpeg",
    "img/images (5).jpeg",
    "img/images (6).jpeg",
    "img/images (7).jpeg",
    "img/images (8).jpeg",
    "img/images (9).jpeg",
    "img/images (10).jpeg",
    "img/images (11).jpeg",
    "img/images (12).jpeg",
    "img/images.jpeg",
    "img/pexels-photo-17457980.jpg",
    "img/photo_2025-03-29_14-22-59.jpg",
    "img/photo_2025-04-01_15-16-22.jpg",
    "img/photo_2025-05-10_10-43-42.jpg",
    "img/photo_2025-07-09_11-33-16.jpg",
    "img/photo_2025-11-15_16-57-24.jpg",
    "img/photo_2026-05-16_20-51-55.jpg",
    "img/photo_2026-05-16_20-51-58.jpg",
    "img/photo_2026-05-27_10-28-11.jpg",
    "img/photo_2026-05-31_18-01-24.jpg",
    "img/photo_2026-06-28_12-29-39.jpg"
];

var GRID = document.getElementById("grid");
var PAIRS_EL = document.getElementById("pairs");
var MOVES_EL = document.getElementById("moves");
var WIN_OVERLAY = document.getElementById("win");
var WIN_MOVES_EL = document.getElementById("win-moves");
var STICKER_SPLASH = document.getElementById("sticker-splash");

var cards = [];
var flipped = [];
var matched = 0;
var moves = 0;
var locked = false;
var currentPairs = [];

var stickerTimer = null;

function pickRandomImages() {
    var shuffled = ALL_IMAGES.slice();
    shuffle(shuffled);
    currentPairs = shuffled.slice(0, 8);
}

function startGame() {
    cards = [];
    flipped = [];
    matched = 0;
    moves = 0;
    locked = false;
    pickRandomImages();

    updateScore();
    WIN_OVERLAY.classList.remove("show");

    var deck = [];
    for (var i = 0; i < currentPairs.length; i++) {
        deck.push({ id: i, img: currentPairs[i] });
        deck.push({ id: i, img: currentPairs[i] });
    }
    shuffle(deck);

    GRID.innerHTML = "";
    for (var i = 0; i < deck.length; i++) {
        var card = document.createElement("div");
        card.className = "card";
        card.dataset.index = i;
        card.dataset.pairId = deck[i].id;

        var inner = document.createElement("div");
        inner.className = "card-inner";

        var front = document.createElement("div");
        front.className = "card-face card-front";

        var back = document.createElement("div");
        back.className = "card-face card-back";

        var img = document.createElement("img");
        img.src = encodeURI(deck[i].img);
        img.draggable = false;
        img.onerror = function () {
            this.style.display = "none";
            var fallback = document.createElement("span");
            fallback.className = "emoji";
            fallback.textContent = "🐱";
            this.parentNode.appendChild(fallback);
        };

        back.appendChild(img);
        inner.appendChild(front);
        inner.appendChild(back);
        card.appendChild(inner);

        card.addEventListener("click", function () {
            flipCard(this);
        });

        GRID.appendChild(card);
        cards.push(card);
    }
}

function flipCard(card) {
    if (locked) return;
    if (card.classList.contains("flipped") || card.classList.contains("matched")) return;
    if (flipped.length >= 2) return;

    card.classList.add("flipped");
    flipped.push(card);

    if (flipped.length === 2) {
        moves++;
        updateScore();
        checkMatch();
    }
}

function checkMatch() {
    var a = flipped[0].dataset.pairId;
    var b = flipped[1].dataset.pairId;

    if (a === b) {
        var c1 = flipped[0];
        var c2 = flipped[1];

        c1.classList.add("matched");
        c2.classList.add("matched");
        matched++;
        updateScore();

        spawnSparkles(c1);
        spawnSparkles(c2);
        showSticker();

        flipped = [];

        if (matched === currentPairs.length) {
            setTimeout(function () {
                WIN_MOVES_EL.textContent = moves;
                WIN_OVERLAY.classList.add("show");
            }, 600);
        }
    } else {
        locked = true;
        setTimeout(function () {
            flipped[0].classList.remove("flipped");
            flipped[1].classList.remove("flipped");
            flipped = [];
            locked = false;
        }, 700);
    }
}

function showSticker() {
    if (stickerTimer) clearTimeout(stickerTimer);
    STICKER_SPLASH.classList.remove("show");
    void STICKER_SPLASH.offsetWidth;
    STICKER_SPLASH.classList.add("show");
    stickerTimer = setTimeout(function () {
        STICKER_SPLASH.classList.remove("show");
    }, 1200);
}

function spawnSparkles(card) {
    var rect = card.getBoundingClientRect();
    var cx = rect.left + rect.width / 2;
    var cy = rect.top + rect.height / 2;

    var emojis = ["⭐", "✨", "💖", "🌟", "💫", "🎉", "💕", "🌈"];

    for (var i = 0; i < 12; i++) {
        var sparkle = document.createElement("div");
        sparkle.className = "sparkle";
        sparkle.style.left = cx + "px";
        sparkle.style.top = cy + "px";
        sparkle.style.setProperty("--tx", (Math.random() - 0.5) * 140 + "px");
        sparkle.style.setProperty("--ty", (Math.random() - 0.5) * 140 - 30 + "px");
        sparkle.style.setProperty("--rot", (Math.random() * 720 - 360) + "deg");
        sparkle.style.setProperty("--delay", Math.random() * 0.15 + "s");
        sparkle.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        document.body.appendChild(sparkle);
        setTimeout(function () {
            sparkle.remove();
        }, 900);
    }
}

function updateScore() {
    PAIRS_EL.textContent = matched;
    MOVES_EL.textContent = moves;
}

function shuffle(arr) {
    for (var i = arr.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
    }
}

function createBackgroundElements() {
    var container = document.getElementById("bg-elements");
    var items = ["🐾", "⭐", "💖", "🌸", "🐱", "✨", "💫", "🦋", "🌼", "🎀"];
    for (var i = 0; i < 15; i++) {
        var el = document.createElement("span");
        el.className = "bg-float";
        el.textContent = items[Math.floor(Math.random() * items.length)];
        el.style.left = Math.random() * 100 + "%";
        el.style.setProperty("--drift", (Math.random() - 0.5) * 60 + "px");
        el.style.animationDuration = (Math.random() * 8 + 10) + "s";
        el.style.animationDelay = Math.random() * 10 + "s";
        el.style.fontSize = (Math.random() * 16 + 18) + "px";
        container.appendChild(el);
    }
}

document.getElementById("restart").addEventListener("click", startGame);

createBackgroundElements();
startGame();

if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js");
}
