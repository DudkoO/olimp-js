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
//   TODO

// TODO: код
