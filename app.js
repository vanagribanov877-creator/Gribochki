// Получаем коллекцию всех элементов с классом .slide
const slides = document.querySelectorAll('.slide');

// Функция для удаления класса .active у всех слайдов
function clearActiveClasses() {
    slides.forEach(function(slide) {
        slide.classList.remove('active');
    });
}

// Перебираем все слайды и вешаем на них обработчик
for (let slide of slides) {
    slide.addEventListener('mouseover', function() {
        // Сначала убираем класс active у всех, потом добавляем текущему
        clearActiveClasses();
        slide.classList.add('active');
    });
}