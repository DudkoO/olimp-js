// Задача "Пиріжки" (набір А)
// У Козака Вуса n пиріжків і m друзів. Кожен друг отримує рівно 3 пиріжки.
// Скільки пиріжків залишиться? (Пиріжків гарантовано вистачить.)
// Вхід: n, потім m (кожне в окремому рядку). Вихід: одне число.
// Запуск: node pyrizhky.js < pyrizhky.in.txt     (правильна відповідь: 4)

const input = require('fs').readFileSync(0, 'utf8');
const words = input.split(/\s+/).filter(w => w !== '');
let pos = 0;
function readNumber() {
    return Number(words[pos++]);
}

// Алгоритм словами:
//   1. Друзям піде 3 * m пиріжків.
//   2. Залишиться n - 3 * m.

const n = readNumber();
const m = readNumber();
console.log(n - 3 * m);
