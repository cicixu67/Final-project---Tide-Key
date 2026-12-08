const drops = document.querySelectorAll(".drop");
const statusText = document.getElementById("status");
const historyList = document.getElementById("history-list");
const clearButton = document.getElementById("clear");
const volumeControl = document.getElementById("volume");

const keyboard = ["a", "s", "d", "f", "j", "k", "l", ";"];
const notes = ["C", "D", "E", "F", "G", "A", "B", "C"];
const noteFiles = ["C5", "D5", "E5", "F5", "G5", "A5", "B5", "C6"];

let volume = 0.75;
const sounds = noteFiles.map((note) => {
    const sound = new Audio("sounds/" + note + ".mp3");
    sound.preload = "auto";
    return sound;
});

function playDrop(index) {
    const sound = sounds[index].cloneNode();
    sound.volume = volume;
    sound.play();

    drops[index].classList.add("active");
    statusText.textContent = "PLAYING " + noteFiles[index];
    addNote(notes[index]);

    sound.addEventListener("ended", () => {
        drops[index].classList.remove("active");
    });

    setTimeout(() => {
        drops[index].classList.remove("active");
        statusText.textContent = "READY TO PLAY";
    }, 450);
}

function addNote(note) {
    const empty = historyList.querySelector("i");
    if (empty) {
        empty.remove();
    }

    const item = document.createElement("span");
    item.className = "note";
    item.textContent = note;
    historyList.appendChild(item);

    if (historyList.children.length > 32) {
        historyList.removeChild(historyList.firstChild);
    }
}

drops.forEach((drop, index) => {
    drop.addEventListener("click", () => playDrop(index));
});

document.addEventListener("keydown", (event) => {
    if (event.repeat) return;
    const index = keyboard.indexOf(event.key.toLowerCase());
    if (index !== -1) playDrop(index);
});

volumeControl.addEventListener("input", () => {
    volume = volumeControl.value / 100;
});

clearButton.addEventListener("click", () => {
    historyList.innerHTML = "<i>Your notes will appear here.</i>";
    statusText.textContent = "NOTES CLEARED";
});
