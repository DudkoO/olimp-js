// Сума
// Дано n чисел. Знайдіть їхню суму.
// Вхід: n, потім n цілих чисел. Вихід: одне число.
// Запуск: node sum.js < numbers.in.txt     (правильна відповідь: 21)

const input = require('fs').readFileSync(0, 'utf8');
const words = input.split(/\s+/).filter(w => w !== '');
let pos = 0;
function readNumber() {
    return Number(words[pos++]);
}

// Алгоритм словами:
//   1. Читаємо n. Табло total = 0.
//   2. n разів: читаємо число і додаємо до total.
//   3. Виводимо total.

const n = readNumber();
let total = 0;
for (let i = 0; i < n; i++) {
    const x = readNumber();
    total = total + x;
}
console.log(total);
