// Найбільше
// Дано n чисел. Виведіть найбільше з них.
// Вхід: n, потім n цілих чисел. Вихід: одне число.
// Запуск: node max.js < numbers.in.txt     (правильна відповідь: 12)
//         node max.js < negative.in.txt    (правильна відповідь: -2)

const input = require('fs').readFileSync(0, 'utf8');
const words = input.split(/\s+/).filter(w => w !== '');
let pos = 0;
function readNumber() {
    return Number(words[pos++]);
}

// Алгоритм словами:
//   TODO

// TODO: код
