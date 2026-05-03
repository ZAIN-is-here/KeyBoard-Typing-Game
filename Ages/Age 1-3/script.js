//Words
let words = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z","1","2","3","4","5","6","7","8","9","0"];

//Random word
function getRandomWord() {
    return words[Math.floor(Math.random() * words.length)];
}

let randomWord = getRandomWord();

//Display random word
function displayWord() {
    randomWord = getRandomWord();
    document.getElementById("random").textContent = "Type the letter: " + randomWord;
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
    let input = document.getElementById("input").value[0]; // Get only the first character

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
    document.getElementById("random").textContent = "Type the letter: " + randomWord;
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
    localStorage.setItem("pass", pass);
    localStorage.setItem("fail", fail);
}

//Save every half second
setInterval(saveGame, 500);

//load Game
function loadGame() {
    pass = parseInt(localStorage.getItem("pass")) || 0;
    fail = parseInt(localStorage.getItem("fail")) || 0;
    showText();
}

//start
function start() {
    loadGame();      // load first
    displayWord();   // then new letter
    showText();      // then update UI
}

//start the game
start();