var audio = document.getElementById("audio");
var btn = document.getElementById("playBtn");
var progress = document.getElementById("progress");
var timeDisplay = document.getElementById("time");
var img = document.querySelector(".img");

// play / pause + glow
btn.addEventListener("click", () => {
    if (audio.paused) {
        audio.play();
        btn.textContent = "⏸";
        img.classList.add("glow"); // start glow
    } else {
        audio.pause();
        btn.textContent = "▶";
        img.classList.remove("glow"); // stop glow
    }
});

// update UI
audio.addEventListener("timeupdate", () => {
    if (!audio.duration) return;

    progress.value = (audio.currentTime / audio.duration) * 100;

    let current = formatTime(audio.currentTime);
    let total = formatTime(audio.duration);
    timeDisplay.textContent = `${current} / ${total}`;
});

// seek
progress.addEventListener("input", () => {
    audio.currentTime = (progress.value / 100) * audio.duration;
});

// when song ends
audio.addEventListener("ended", () => {
    btn.textContent = "▶";
    img.classList.remove("glow"); // stop glow
});

// format time
function formatTime(seconds) {
    let mins = Math.floor(seconds / 60);
    let secs = Math.floor(seconds % 60);
    if (secs < 10) secs = "0" + secs;
    return `${mins}:${secs}`;
}
