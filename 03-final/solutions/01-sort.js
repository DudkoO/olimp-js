// 01. Пастка: sort() без функції сортує як текст - РОЗВ'ЯЗОК
// Запуск: node 01-sort.js

const numbers = [10, 9, 1, 100];

console.log([...numbers].sort());                   // [ 1, 10, 100, 9 ] - як слова
console.log([...numbers].sort((a, b) => a - b));   // [ 1, 9, 10, 100 ]

// TODO: за спаданням - міняємо місцями a і b
console.log([...numbers].sort((a, b) => b - a));   // [ 100, 10, 9, 1 ]
