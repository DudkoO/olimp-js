// 04. Знайдіть помилку (1)
// Програма має вивести суму: 25. Що вона виводить?
// Знайдіть рядок з помилкою, поясніть, що відбувається, і виправте.
// Запуск: node 04-bug-1.js

const prices = [7, 3, 8, 2, 5];

let total = 0;
for (let i = 0; i < prices.length; i++) {
    total = 0;
    total = total + prices[i];
}
console.log(total);
