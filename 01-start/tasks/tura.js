// Задача "Тура" (тренувальний тур I етапу, задача A)
// Шахівниця n x m, тура в нижньому лівому куті.
// Скільки клітин вона може зайняти за один хід?
// Вхід: два числа n і m. Вихід: одне число.
// Запуск: node tura.js < tura.in.txt     (правильна відповідь: 14)

const input = require('fs').readFileSync(0, 'utf8');
const words = input.split(/\s+/).filter(w => w !== '');
let pos = 0;
function readNumber() {
    return Number(words[pos++]);
}

// Алгоритм словами:
//   TODO: спершу розв'яжіть приклад 8 x 8 на папері

const n = readNumber();
const m = readNumber();
// TODO: код
