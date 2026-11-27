// 04. Знайдіть помилку (2) - РОЗВ'ЯЗОК
// Було: виводить 4.
// Помилка: total = prices[i] не додає, а замінює. Старе значення пропадає,
// лишається останнє число. Треба "було + нове": total = total + prices[i].

const prices = [2, 6, 4];

let total = 0;
for (let i = 0; i < prices.length; i++) {
    total = total + prices[i];
}
console.log(total);              // 12
