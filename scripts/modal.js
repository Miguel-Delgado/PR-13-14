// Скрипт для управления модальными окнами проектов

document.addEventListener('DOMContentLoaded', function() {
    // Инициализация модальных окон Bootstrap
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.addEventListener('show.bs.modal', function(event) {
            const button = event.relatedTarget;
            const projectTitle = button.closest('.card-body').querySelector('.card-title').textContent;
            const modalTitle = modal.querySelector('.modal-title');
            modalTitle.textContent = projectTitle;
        });
    });
});
