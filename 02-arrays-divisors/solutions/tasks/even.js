// Парні
// Дано n чисел. Скільки серед них парних?
// Вхід: n, потім n цілих чисел. Вихід: одне число.
// Запуск: node even.js < numbers.in.txt     (правильна відповідь: 3)
// Пастка: чи парне від'ємне число -4? А що дає -3 % 2 у JavaScript?

const input = require('fs').readFileSync(0, 'utf8');
const words = input.split(/\s+/).filter(w => w !== '');
let pos = 0;
function readNumber() {
    return Number(words[pos++]);
}

// Алгоритм словами:
//   1. Читаємо n. Лічильник count = 0.
//   2. n разів: читаємо число; якщо остача від ділення на 2 дорівнює 0 - count++.
//   3. Виводимо count.
// Пастка: -3 % 2 у JavaScript дає -1, а не 1. Тому непарні через "=== 1" не шукаємо:
// число -3 так не знайдеться. Перевіряємо парні через "=== 0": -4 % 2 дає 0
// (node друкує -0, але -0 === 0 дає true), і -4 рахується правильно.

const n = readNumber();
let count = 0;
for (let i = 0; i < n; i++) {
    const x = readNumber();
    if (x % 2 === 0) {
        count++;
    }
}
console.log(count);
