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
