const numbers = [3, -2, 0, 7, -5, 0, 4];

// Знімок вихідного масиву, щоб потім перевірити, що він не змінився
const snapshot = [...numbers];

// Підрахунок додатних, від'ємних чисел і нулів
const positiveCount = numbers.filter((n) => n > 0).length;
const negativeCount = numbers.filter((n) => n < 0).length;
const zeroCount = numbers.filter((n) => n === 0).length;

// Новий масив квадратів лише додатних чисел.
// filter і map не змінюють вихідний масив, а повертають новий.
const positiveSquares = numbers
    .filter((n) => n > 0)
    .map((n) => n * n);

// Перевірка: вихідний масив залишився без змін
const isUnchanged =
    numbers.length === snapshot.length &&
    numbers.every((n, i) => n === snapshot[i]);

// Виведення в консоль
console.log('Вихідний масив:', numbers);
console.log('Додатних:', positiveCount);
console.log("Від'ємних:", negativeCount);
console.log('Нулів:', zeroCount);
console.log('Квадрати додатних:', positiveSquares);
console.log('Вихідний масив не змінився:', isUnchanged);

// Виведення на сторінку
const show = (id, value) => {
    document.getElementById(id).textContent = value;
};

show('source', `[${numbers.join(', ')}]`);
show('positive', positiveCount);
show('negative', negativeCount);
show('zero', zeroCount);
show('squares', `[${positiveSquares.join(', ')}]`);
show('source-after', `[${numbers.join(', ')}]`);
show('unchanged', isUnchanged ? 'так ✅' : 'ні ❌');
