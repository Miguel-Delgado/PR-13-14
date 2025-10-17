// Основной скрипт для инициализации функциональности

document.addEventListener('DOMContentLoaded', function() {
    // Анимация прогресс-баров
    animateProgressBars();

    // Инициализация других компонентов
    console.log('Главная страница загружена');
});

function animateProgressBars() {
    const progressBars = document.querySelectorAll('.progress-bar');
    progressBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0%';
        setTimeout(() => {
            bar.style.width = width;
        }, 500);
    });
}
