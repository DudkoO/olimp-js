// Задача "Фотографія" (II етап 2026, задача A)
// Фотографія n x n, рамка навколо неї товщиною t з кожного боку.
// Яка площа рамки?
// Вхід: два числа n і t (3 <= n <= 10^9, 2t < n). Вихід: одне число.
// Запуск: node photo.js < photo.in.txt      (правильна відповідь: 56)
//         node photo.js < photo-big.in.txt  (правильна відповідь: 2999999990000000008)

const input = require('fs').readFileSync(0, 'utf8');
const words = input.split(/\s+/).filter(w => w !== '');
let pos = 0;
function readNumber() {
    return Number(words[pos++]);
}
function readBig() {
    return BigInt(words[pos++]);
}

// Алгоритм словами:
//   TODO: намалюйте приклад 5 x 5 з рамкою 2 і порахуйте площу рамки

// TODO: код. Подумайте, яка найбільша може бути відповідь.
