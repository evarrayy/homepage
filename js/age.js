const birthday = new Date("2011-04-07T00:00:00");

function updateAge() {
    const now = new Date();

    const age = (now - birthday) / (1000 * 60 * 60 * 24 * 365.2425);

    document.getElementById("age").textContent = age.toFixed(8);
}

updateAge();
setInterval(updateAge, 100);
