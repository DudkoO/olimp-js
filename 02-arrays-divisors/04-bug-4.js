// 04. Знайдіть помилку (4)
// Температури трьох зимових ночей. Програма має вивести найвищу: -2. Що вона виводить?
// Знайдіть рядок з помилкою, поясніть, що відбувається, і виправте.
// Запуск: node 04-bug-4.js

const temperatures = [-5, -2, -9];

let best = 0;
for (let i = 0; i < temperatures.length; i++) {
    if (temperatures[i] > best) {
        best = temperatures[i];
    }
}
console.log(best);
