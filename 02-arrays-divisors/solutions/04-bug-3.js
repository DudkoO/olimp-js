// 04. Знайдіть помилку (3) - РОЗВ'ЯЗОК
// Було: виводить NaN (Not a Number - "не число").
// Помилка: i <= prices.length. Шафки мають номери від 0 до 4, а цикл доходить до 5.
// prices[5] - такої шафки нема, там undefined. 25 + undefined дає NaN.
// Правильно: i < prices.length.

const prices = [7, 3, 8, 2, 5];

let total = 0;
for (let i = 0; i < prices.length; i++) {
    total = total + prices[i];
}
console.log(total);              // 25
