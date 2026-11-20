// Задача "Тура" (тренувальний тур I етапу, задача A)
// Шахівниця n x m, тура в нижньому лівому куті.
// Скільки клітин вона може зайняти за один хід?
// Вхід: два числа n і m. Вихід: одне число.
// Запуск: node rook.js < rook.in.txt     (правильна відповідь: 14)

const input = require('fs').readFileSync(0, 'utf8');
const words = input.split(/\s+/).filter(w => w !== '');
let pos = 0;
function readNumber() {
    return Number(words[pos++]);
}

// Алгоритм словами:
//   1. З кута тура ходить або вгору, або вправо.
//   2. Вгору є n - 1 клітин, вправо m - 1.
//   3. Відповідь - їхня сума.

const n = readNumber();
const m = readNumber();
console.log((n - 1) + (m - 1));
