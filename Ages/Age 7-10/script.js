//Words
let words = [
    "animal", "garden", "school", "pencil", "window",
    "orange", "banana", "monkey", "tiger", "rabbit",
    "rocket", "castle", "friend", "family", "people",
    "jungle", "forest", "river", "cloud", "mountain",
    "music", "piano", "guitar", "bridge", "market",
    "planet", "dragon", "pirate", "circle", "square",
    "triangle", "number", "letter", "schoolbag", "teacher",
    "student", "classroom", "computer", "keyboard", "mouse",
    "screen", "button", "window", "door", "floor",
    "street", "village", "city", "country", "world",
    "sunshine", "rainbow", "thunder", "lightning", "weather",
    "summer", "winter", "spring", "autumn", "season",
    "bottle", "biscuit", "chocolate", "icecream", "juice",
    "breakfast", "lunch", "dinner", "kitchen", "bedroom",
    "bathroom", "livingroom", "hospital", "airport", "station"
];

//Random word
function getRandomWord() {
    return words[Math.floor(Math.random() * words.length)];
}

let randomWord = getRandomWord();

//Display random word
function displayWord() {
    randomWord = getRandomWord();
    document.getElementById("random").textContent = "Type the word: " + randomWord;
}

//Variables
let pass = 0;
let fail = 0;
let showpass = document.getElementById("passed");
let showfail = document.getElementById("failed");

//audios
let passAudio = new Audio("assets/audios/success.mp3");
let failAudio = new Audio("assets/audios/failed.mp3");

//Audio Volume
passAudio.volume = 1;
failAudio.volume = 1;

//Check input
function checkinput() {
    let input = document.getElementById("input").value;

    if (input.toLowerCase().trim() === randomWord) {
        pass++;
        showpass.textContent = "Passed: " + pass;
        passAudio.pause();
        passAudio.currentTime = 0;
        passAudio.play();
    } else {
        fail++;
        showfail.textContent = "Failed: " + fail;
        failAudio.pause();
        failAudio.currentTime = 0;
        failAudio.play();
    }

    document.getElementById("input").value = "";
    displayWord();
}

//Show all Text
function showText() {
    document.getElementById("random").textContent = "Type the word : " + randomWord;
    showpass.textContent = "Passed: " + pass;
    showfail.textContent = "Failed: " + fail;
}

//Check for Enter key
document.getElementById("input").addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        checkinput();
    }
});


//Save Game
function saveGame() {
    localStorage.setItem("pass2", pass);
    localStorage.setItem("fail2", fail);
}

//Save every half second
setInterval(saveGame, 500);

//load Game
function loadGame() {
    pass = parseInt(localStorage.getItem("pass2")) || 0;
    fail = parseInt(localStorage.getItem("fail2")) || 0;
    showText();
}

//start
function start() {
    loadGame();      // load first
    displayWord();   // then new word
    showText();      // then update UI
}

//start the game
start();