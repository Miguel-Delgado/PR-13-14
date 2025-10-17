// Скрипт для валидации форм

document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            let isValid = true;
            let errors = [];

            // Валидация имени
            if (name.length < 2) {
                isValid = false;
                errors.push('Имя должно содержать минимум 2 символа');
            }

            // Валидация email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                isValid = false;
                errors.push('Введите корректный email адрес');
            }

            // Валидация сообщения
            if (message.length < 10) {
                isValid = false;
                errors.push('Сообщение должно содержать минимум 10 символов');
            }

            if (isValid) {
                // Отправка формы (здесь можно добавить AJAX запрос)
                alert('Сообщение отправлено успешно!');
                contactForm.reset();
            } else {
                alert('Ошибки валидации:\n' + errors.join('\n'));
            }
        });
    }

    // Валидация формы добавления записи в дневник
    const addEntryForm = document.getElementById('add-entry-form');
    if (addEntryForm) {
        addEntryForm.addEventListener('submit', function(event) {
            event.preventDefault();

            const date = document.getElementById('entry-date').value;
            const title = document.getElementById('entry-title').value.trim();
            const description = document.getElementById('entry-description').value.trim();

            if (!date || !title) {
                alert('Пожалуйста, заполните все обязательные поля');
                return;
            }

            // Добавление новой записи (здесь можно добавить логику сохранения)
            alert('Запись добавлена успешно!');
            addEntryForm.reset();
            // Закрытие модального окна
            const modal = bootstrap.Modal.getInstance(document.getElementById('addEntryModal'));
            modal.hide();
        });
    }
});
