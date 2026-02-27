// Находим нужные элементы на странице по их ID
const helloText = document.getElementById('helloText');
const greenButton = document.getElementById('greenButton');
const orangeButton = document.getElementById('orangeButton');

// Добавляем "слушателя" на зеленую кнопку. 
// Когда на нее кликнут, выполнится функция.
greenButton.addEventListener('click', function() {
    // Меняем цвет текста на зеленый
    helloText.style.color = 'lightgreen';
});

// То же самое для оранжевой кнопки
orangeButton.addEventListener('click', function() {
    // Меняем цвет текста на оранжевый
    helloText.style.color = 'orange';
});