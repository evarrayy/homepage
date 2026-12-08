const profile = document.querySelector(".profile");
const element = document.querySelector(".lizard");

const rect = profile.getBoundingClientRect();

element.style.position = "absolute";
element.style.left = `${rect.left + 780 + window.scrollX}px`;
element.style.top = `${rect.top + window.scrollY}px`;

const img = document.querySelector(".lizard");
const sound = document.getElementById('weh');

img.addEventListener('click', () => {
    // Перезапускаем анимацию
    img.classList.remove('active');
    void img.offsetWidth;
    img.classList.add('active');

    // Проигрываем звук
    sound.currentTime = 0;
    sound.play();
});
