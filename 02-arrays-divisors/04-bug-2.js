// 04. Знайдіть помилку (2)
// Програма має вивести суму: 12. Що вона виводить?
// Знайдіть рядок з помилкою, поясніть, що відбувається, і виправте.
// Запуск: node 04-bug-2.js

const prices = [2, 6, 4];

let total = 0;
for (let i = 0; i < prices.length; i++) {
    total = prices[i];
}
console.log(total);
