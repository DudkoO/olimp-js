// 02. Один цикл - різні табло - РОЗВ'ЯЗОК
// Запуск: node 02-three-roles.js

const prices = [7, 3, 8, 2, 5];

let total = 0;
for (let i = 0; i < prices.length; i++) {
    total = total + prices[i];
}
console.log(total);              // 25

let count = 0;
for (let i = 0; i < prices.length; i++) {
    if (prices[i] % 2 === 0) {
        count++;
    }
}
console.log(count);              // 2

let best = prices[0];
for (let i = 0; i < prices.length; i++) {
    if (prices[i] > best) {
        best = prices[i];
    }
}
console.log(best);               // 8

// TODO 1: найменше. Те саме "найкраще досі", тільки знак < замість >.
let smallest = prices[0];
for (let i = 0; i < prices.length; i++) {
    if (prices[i] < smallest) {
        smallest = prices[i];
    }
}
console.log(smallest);           // 2

// TODO 2: добуток. Починаємо з 1: якщо почати з 0, добуток весь час буде 0.
let product = 1;
for (let i = 0; i < prices.length; i++) {
    product = product * prices[i];
}
console.log(product);            // 1680
