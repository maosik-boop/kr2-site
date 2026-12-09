// Задача 1011: «Определить значение функции Z = 1/(XY) при произвольных X и Y».
// Особый случай: при X = 0 или Y = 0 произведение XY равно нулю, делить нельзя.

let result;
let check = false;   // true — расчёт выполнен, результат можно отправлять

const elementX = document.getElementById('x');
const elementY = document.getElementById('y');
const elementResult = document.getElementById('result');
const elementMessage = document.getElementById('message');

function verify() {
    const x = parseFloat(elementX.value);
    const y = parseFloat(elementY.value);

    // проверка ввода: нужны два числа (любых, в том числе отрицательных и нуль)
    if (isNaN(x) || isNaN(y)) {
        check = false;
        elementResult.value = 'не определён';
        elementMessage.textContent = 'Введите два числа.';
        return;
    }

    const product = x * y;
    if (product === 0) {
        result = 'Функция не определена: XY = 0, деление на ноль';
    } else {
        result = 'Z = ' + (1 / product);
    }

    check = true;
    elementResult.value = result;
    elementMessage.textContent = '';
}

function send() {
    if (check) {
        document.getElementById('UserEnter').submit();
    } else {
        alert('Есть недостатки. Повторите ввод и нажмите «Проверить»');
    }
}

// после любого изменения данных результат нужно пересчитать
[elementX, elementY].forEach(el => el.addEventListener('input', () => {
    check = false;
    elementResult.value = 'не определён';
}));

document.getElementById('verify').addEventListener('click', verify);
document.getElementById('send').addEventListener('click', send);
