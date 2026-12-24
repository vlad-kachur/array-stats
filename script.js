const numbers = [3, -2, 0, 7, -5, 0, 4];

// Снимок исходного массива, чтобы потом проверить, что он не изменился
const snapshot = [...numbers];

// Подсчёт положительных, отрицательных чисел и нулей
const positiveCount = numbers.filter((n) => n > 0).length;
const negativeCount = numbers.filter((n) => n < 0).length;
const zeroCount = numbers.filter((n) => n === 0).length;

// Новый массив квадратов только положительных чисел.
// filter и map не меняют исходный массив, а возвращают новый.
const positiveSquares = numbers
    .filter((n) => n > 0)
    .map((n) => n * n);

// Проверка: исходный массив остался без изменений
const isUnchanged =
    numbers.length === snapshot.length &&
    numbers.every((n, i) => n === snapshot[i]);

// Вывод в консоль
console.log('Исходный массив:', numbers);
console.log('Положительных:', positiveCount);
console.log('Отрицательных:', negativeCount);
console.log('Нулей:', zeroCount);
console.log('Квадраты положительных:', positiveSquares);
console.log('Исходный массив не изменился:', isUnchanged);

// Вывод на страницу
const show = (id, value) => {
    document.getElementById(id).textContent = value;
};

show('source', `[${numbers.join(', ')}]`);
show('positive', positiveCount);
show('negative', negativeCount);
show('zero', zeroCount);
show('squares', `[${positiveSquares.join(', ')}]`);
show('source-after', `[${numbers.join(', ')}]`);
show('unchanged', isUnchanged ? 'да ✅' : 'нет ❌');
