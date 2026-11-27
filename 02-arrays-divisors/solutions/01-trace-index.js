// 01. Номер шафки чи те, що в ній? - РОЗВ'ЯЗОК
// Запуск: node 01-trace-index.js
//
//   номер шафки (i):       0  1  2  3  4
//   що в ній (prices[i]):  7  3  8  2  5

const prices = [7, 3, 8, 2, 5];

let total = 0;
for (let i = 0; i < prices.length; i++) {
    total = total + i;
}
console.log(total);                           // 10

// Чому 10: тут додаємо i - номер шафки, а не те, що в ній лежить.
// 0 + 1 + 2 + 3 + 4 = 10. Щоб додавати вміст, треба prices[i].
