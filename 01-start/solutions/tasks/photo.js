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
//   1. Разом із рамкою виходить квадрат зі стороною n + 2t.
//   2. Площа рамки = площа великого квадрата мінус площа фото: (n + 2t)^2 - n^2.
//   3. Відповідь до 3 * 10^18 - більше за 9 * 10^15, тому BigInt.

const n = readBig();
const t = readBig();
const big = n + 2n * t;          // сторона квадрата з рамкою
console.log((big * big - n * n).toString());
