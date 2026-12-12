const creationDate = new Date(2026, 11, 4);

function updateDays() {
    const today = new Date();

    const start = Date.UTC(
        creationDate.getFullYear(),
        creationDate.getMonth(),
        creationDate.getDate()
    );

    const now = Date.UTC(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
    );

    document.getElementById("days").textContent =
        Math.floor((now - start) / 86400000);
}

updateDays();
