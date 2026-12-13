async function getRandomCat() {
    const response = await fetch("https://cataas.com/cat?json=true");
    const cat = await response.json();

    return `https://cataas.com/cat/${cat.id}`;
}

async function loadCats() {
    const images = document.querySelectorAll(".random-cat");

    for (const img of images) {
        try {
            const url = await getRandomCat();

            img.src = url;
            await img.decode();

            img.classList.add("loaded");
        } catch (error) {
            console.error("Failed to load cat:", error);
        }
    }
}

loadCats();
