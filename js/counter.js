const creationDate = new Date(2026, 11, 13, 18);

function updateDays() {
    const today = new Date();

    const start = Date.UTC(
        creationDate.getFullYear(),
        creationDate.getMonth(),
      creationDate.getDate(),
      creationDate.getHours()
    );

    const now = Date.UTC(
        today.getFullYear(),
        today.getMonth(),
      today.getDate(),
      today.getHours()
    );

    document.getElementById("days").textContent =
        Math.floor((now - start) / 3600000);
}

updateDays();
