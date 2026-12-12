// Home - Release countdown (timer)
const releaseDate = new Date("2027-03-14T18:00:00");

const countdownBox = document.getElementById("countdown");
const cdLabel = document.getElementById("cdLabel");
const cdDays = document.getElementById("cdDays");
const cdHours = document.getElementById("cdHours");
const cdMinutes = document.getElementById("cdMinutes");
const cdSeconds = document.getElementById("cdSeconds");

function pad(number) {
    return String(number).padStart(2, "0");
}

function updateCountdown() {
    const timeLeft = releaseDate - Date.now();

    if (timeLeft <= 0) {
        countdownBox.classList.add("released");
        cdLabel.innerHTML = "<strong>Neon Drift</strong> is out now!";
        clearInterval(countdownTimer);
        return;
    }

    cdDays.textContent = pad(Math.floor(timeLeft / 86400000));
    cdHours.textContent = pad(Math.floor(timeLeft / 3600000) % 24);
    cdMinutes.textContent = pad(Math.floor(timeLeft / 60000) % 60);
    cdSeconds.textContent = pad(Math.floor(timeLeft / 1000) % 60);
}

const countdownTimer = setInterval(updateCountdown, 1000);
updateCountdown();
