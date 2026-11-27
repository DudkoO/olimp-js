// 05. Дільники числа: перебір - РОЗВ'ЯЗОК
// Запуск: node 05-divisors.js

const n = 12;

let count = 0;
for (let d = 1; d <= n; d++) {
    if (n % d === 0) {
        console.log(d);
        count++;
    }
}
console.log('дільників:', count);      // 6

// TODO 1: сума дільників - той самий перебір, тільки накопичувач замість лічильника
let sum = 0;
for (let d = 1; d <= n; d++) {
    if (n % d === 0) {
        sum = sum + d;
    }
}
console.log('сума дільників:', sum);   // 28

// TODO 2: досконале число. Перебираємо d від 1 до m - 1 (без самого числа).
const m = 28;
let sumWithoutItself = 0;
for (let d = 1; d < m; d++) {
    if (m % d === 0) {
        sumWithoutItself = sumWithoutItself + d;
    }
}
console.log(m, 'досконале:', sumWithoutItself === m);    // 28 досконале: true
// Для 12: 1 + 2 + 3 + 4 + 6 = 16, не 12 - не досконале.
