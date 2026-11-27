// 03. Перевірка: що виведе програма?
// Відповідь запишіть на аркуші, не запускаючи. Потім запустіть і порівняйте.
// Запуск: node 03-check.js

const array = [4, 9, 6, 1, 7];

let count = 0;
for (let i = 0; i < array.length; i++) {
    if (array[i] > 5) {
        count++;
    }
}
console.log(count);              // 3: числа 9, 6 і 7
