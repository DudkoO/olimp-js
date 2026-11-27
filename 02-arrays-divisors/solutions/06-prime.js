// 06. Просте число і підзадачі - РОЗВ'ЯЗОК
// Запуск: node 06-prime.js

const n = 999999937;

// Спосіб 1: рахуємо дільники (повільно для великих n)
console.time('спосіб 1');
let count = 0;
for (let d = 1; d <= n; d++) {
    if (n % d === 0) {
        count++;
    }
}
console.log(count === 2);                // true
console.timeEnd('спосіб 1');

// Спосіб 2: прапорець і перебір до кореня.
// TODO: для n = 1 цикл не виконується жодного разу (2 * 2 > 1), і прапорець лишається true.
// Виправлення: на старті вважаємо простими лише числа від 2.
console.time('спосіб 2');
let prime = n >= 2;                      // true, якщо n не менше 2; для 0 і 1 - одразу false
for (let d = 2; d * d <= n; d++) {
    if (n % d === 0) {
        prime = false;
        break;                           // вийти з циклу
    }
}
console.log(prime);                      // true
console.timeEnd('спосіб 2');
