const form = document.querySelector('.info');
const submitBtn = document.querySelector('.submit-btn');

const circle = document.querySelector('.circle');
const head = document.querySelector('.head');
const text = document.querySelector('.text');

submitBtn.addEventListener('click', function() {
    circle.style.backgroundColor = form.color.value;
    head.textContent = form.title.value;
    text.textContent = form.text.value;
});
