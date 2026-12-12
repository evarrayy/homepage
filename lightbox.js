const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

document.querySelectorAll(".gallery img").forEach(img => {
    img.addEventListener("click", () => {
        lightboxImg.src = img.src;
        lightbox.classList.add("active");
    });
});

// Закрытие по клику
lightbox.addEventListener("click", () => {
    lightbox.classList.remove("active");
});

// Закрытие по Escape
document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
        lightbox.classList.remove("active");
    }
});
