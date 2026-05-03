// Audio
let clickaudio = new Audio("assets/audios/click.mp3");

// Set the volume to 1 (maximum)
clickaudio.volume = 1;

// Add click event listener to the button
document.getElementById("btn1").addEventListener("click", function () {
    clickaudio.currentTime = 0;
    clickaudio.play();

    // wait a bit before going to next page
    setTimeout(() => {
        window.location.href = "Ages/Age 1-3/index.html";
    }, 300); // 300ms delay
});

document.getElementById("btn2").addEventListener("click", function () {
    clickaudio.currentTime = 0;
    clickaudio.play();

    // wait a bit before going to next page
    setTimeout(() => {
        window.location.href = "Ages/Age 4-6/index.html";
    }, 300); // 300ms delay
});

document.getElementById("btn3").addEventListener("click", function () {
    clickaudio.currentTime = 0;
    clickaudio.play();

    // wait a bit before going to next page
    setTimeout(() => {
        window.location.href = "Ages/Age 7-10/index.html";
    }, 300); // 300ms delay
});

document.getElementById("btn4").addEventListener("click", function () {
    clickaudio.currentTime = 0;
    clickaudio.play();

    // wait a bit before going to next page
    setTimeout(() => {
        window.location.href = "Ages/Age 11-16/index.html";
    }, 300); // 300ms delay
});