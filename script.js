
let hours = 0, minutes = 0, seconds = 0, milliseconds = 0;
let interval = null;
let isRunning = false;

const timeMain = document.getElementById("timeMain");
const timeMs = document.getElementById("timeMs");
const laps = document.getElementById("laps");

document.getElementById("start").addEventListener("click", () => {
    if (!isRunning) {
        isRunning = true;
        interval = setInterval(runTimer, 10);
    }
});

document.getElementById("pause").addEventListener("click", () => {
    isRunning = false;
    clearInterval(interval);
});

document.getElementById("reset").addEventListener("click", () => {
    isRunning = false;
    clearInterval(interval);
    hours = minutes = seconds = milliseconds = 0;
    timeMain.textContent = "00:00:00";
    timeMs.textContent = "000";

    // Add a separator to mark new session, but keep old laps
    const separator = document.createElement("li");
    separator.textContent = "— New Session —";
    separator.style.fontStyle = "italic";
    separator.style.opacity = "0.6";
    laps.prepend(separator);
});

document.getElementById("lap").addEventListener("click", () => {
    const li = document.createElement("li");
    li.textContent = `Lap - ${format(hours)}:${format(minutes)}:${format(seconds)}.${formatMs(milliseconds)}`;
    laps.appendChild(li);
});

function runTimer() {
    milliseconds += 10;

    if (milliseconds >= 1000) {
        milliseconds = 0;
        seconds++;
    }
    if (seconds >= 60) {
        seconds = 0;
        minutes++;
    }
    if (minutes >= 60) {
        minutes = 0;
        hours++;
    }

    timeMain.textContent = `${format(hours)}:${format(minutes)}:${format(seconds)}`;
    timeMs.textContent = formatMs(milliseconds);
}

function format(unit) {
    return unit < 10 ? "0" + unit : unit;
}

function formatMs(ms) {
    return ms.toString().padStart(3, "0");
}
