// Шаблон олімпіадної задачі.
// Для кожної нової задачі копіюйте цей файл і пишіть код у частині "РОЗВ'ЯЗОК".
// Запуск: node template.js < input.txt

// ---------- ЧИТАННЯ ВВОДУ (цю частину не змінюємо) ----------
const input = require('fs').readFileSync(0, 'utf8');      // увесь ввід одним великим текстом
const words = input.split(/\s+/).filter(w => w !== '');   // ділимо текст на слова по пробілах і переносах рядків
let pos = 0;                                              // номер слова, яке читатимемо наступним

function readNumber() {          // наступне слово як звичайне число
    return Number(words[pos++]);
}

function readBig() {             // наступне слово як BigInt (для дуже великих чисел)
    return BigInt(words[pos++]);
}

function readWord() {            // наступне слово як текст
    return words[pos++];
}

// ---------- РОЗВ'ЯЗОК ----------
const n = readNumber();          // читаємо перше число
console.log(n);                  // друкуємо відповідь
