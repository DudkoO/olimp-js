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
//   1. Читаємо n і перше число: поки що воно найбільше.
//   2. Ще n - 1 разів: читаємо число; якщо воно більше за best - запам'ятовуємо.
//   3. Виводимо best.
// Не починаємо з best = 0: якщо всі числа від'ємні, вийде 0, якого в даних нема.

const n = readNumber();
let best = readNumber();
for (let i = 1; i < n; i++) {
    const x = readNumber();
    if (x > best) {
        best = x;
    }
}
console.log(best);
