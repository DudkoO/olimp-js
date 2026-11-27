// 04. Знайдіть помилку (4) - РОЗВ'ЯЗОК
// Було: виводить 0.
// Помилка: best = 0 на старті. Усі температури менші за 0, жодна не "перемогла" 0,
// і програма вивела число, якого в масиві взагалі нема.
// Правильно: починати з першого елемента масиву.

const temperatures = [-5, -2, -9];

let best = temperatures[0];
for (let i = 1; i < temperatures.length; i++) {
    if (temperatures[i] > best) {
        best = temperatures[i];
    }
}
console.log(best);               // -2
