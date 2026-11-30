// 03. Пастка: ділення - РОЗВ'ЯЗОК
// Запуск: node 03-division.js
//
// У JavaScript 7 / 2 дає 3.5, а не 3.
//
// Загальна форма запису:
//   Math.floor(a / b)    - ціла частина від ділення (для невід'ємних чисел)
//   a % b                - остача

console.log(7 / 2);                  // 3.5
console.log(Math.floor(7 / 2));      // 3
console.log(7 % 2);                  // 1

// TODO: яйця
const eggs = 20;
const perBox = 6;
console.log(Math.floor(eggs / perBox));   // 3 повні коробки
console.log(eggs % perBox);               // 2 яйця залишиться
