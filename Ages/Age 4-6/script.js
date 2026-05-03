//Words
let words = [
    "cat", "dog", "sun", "ball", "car", "tree",
    "book", "fish", "milk", "star", "moon",
    "red", "blue", "hat", "pen", "cup",
    "toy", "bed", "run", "jump", "eat",
    "apple", "cake", "duck", "bird", "frog",
    "shoe", "sock", "door", "box", "bag",
    "ice", "egg", "bus", "bat", "cow"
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
    document.getElementById("random").textContent = "Type the word: " + randomWord;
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
    localStorage.setItem("pass1", pass);
    localStorage.setItem("fail1", fail);
}

//Save every half second
setInterval(saveGame, 500);

//load Game
function loadGame() {
    pass = parseInt(localStorage.getItem("pass1")) || 0;
    fail = parseInt(localStorage.getItem("fail1")) || 0;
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