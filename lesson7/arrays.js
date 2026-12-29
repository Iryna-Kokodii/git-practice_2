// let number = 10;
// let number2 = 20;

// let numbers = [10, 20, 30, 40, 50];
// let numbers2 = new Array(10, 20, 30, 40, 50);

// const namesList = ['Alex', 'David', 5, true, false, 'Oleh'];
// console.log(namesList);

// console.log(namesList[0]);
// console.log(namesList[1]);
// console.log(namesList[2]);
// console.log(namesList[namesList.length - 1]);

// const firstName = namesList[0];
// // console.log(firstName.toUpperCase());

// const fruits = ['apple', 'pineapple', 'orange', 'banana'];

// // for (let i = 0; i < fruits.length; i++) {
// //     console.log(`Id: ${i}, value: ${fruits[i]}`);
// // }

// for (const fruit of fruits) {
//    console.log(fruit);
// }

// let array = [1, 2, 3, 4, 5, 6, 'x', 'y', 5353, 5353];
// let arrayNumbers = [];

// for (const item of array) {
//     if (typeof item === 'number') {
//         arrayNumbers.push(item);
//     }
// }

// console.log(arrayNumbers);


// let words = ['Apple', 'hoUse', 'STring'];
// let wordsUpperCase = [];

// for (let i = 0; i < words.length; i++) {
//     wordsUpperCase.push(words[i].toUpperCase());
// }

// console.log(wordsUpperCase);

// const text = 'JavaScript є потужним інструментом';
// const words = text.split(' ');
// console.log(words); // ["JavaScript", "є", "потужним", "інструментом"]

// const fruits = ["груша", "персик", "вишня"];
// const fruitString = fruits.join(", ");
// console.log(fruitString); // "груша, персик, вишня"

// const numbers = [5, 10, 15, 20];
// console.log(numbers.indexOf(15)); // 2


// const colors = ["синій", "жовтий", "зелений"];
// console.log(colors.includes("жовтий")); // true


// const stack = [2, 4, 6];
// stack.push(8, 10);
// console.log(stack); // [2, 4, 6, 8, 10]

// const stack = [3, 6, 9, 12];
// const removedItem = stack.pop();
// console.log(removedItem); // 12
// console.log(stack); // [3, 6, 9]


// const queue = ["x", "y", "z"];
// const firstItem = queue.shift();
// console.log(firstItem); // "x"
// console.log(queue); // ["y", "z"]

// const queue = ["b", "c"];
// queue.unshift("a");
// console.log(queue); // ["a", "b", "c"]

// const digits = [100, 1, 2, 3, 4, 5];
// const part = digits.slice(0, 5);
// console.log(part); // [2, 3, 4]

// const colors = ["червоний", "синій", "зелений"];
// colors.splice(1, 1, "жовтий", "оранжевий");
// console.log(colors); // ["червоний", "жовтий", "оранжевий", "синій", "зелений"]

// const firstArray = [1, 2];
// const secondArray = [3, 4];
// const combinedArray = firstArray.concat(secondArray);
// console.log(combinedArray); // [1, 2, 3, 4]

// const numbers = [2, 4, 6, 8, 10];
// numbers.forEach((num) => {
//     console.log(num / 2);
// });

// const numbers = [10, 15, 20, 25, 30];
// const greaterThan20 = numbers.filter((num) => num > 20);
// // const greaterThan20 = numbers.filter(function (number) {
// //     // if (number > 20) {
// //     //     return true;
// //     // } else {
// //     //     return false;
// //     // }
// //     return number > 20;
// // })
// console.log(greaterThan20);

// const words = ["яблуко", "груша", "апельсин", "виноград"];
// const result = words.find((word) => word.length > 6);
// console.log(result);

// const numbers = [100, 200, 300, 400];
// const index = numbers.findIndex((num) => num > 250);
// console.log(index);

// const numbers = [1, 2, 3, 4];
// const squares = numbers.map((num) => num + 10);

// console.log(squares);


// const names = ['B', 'C', 'D', 'A'];
// names.sort();

// const numbers = [1, 2, 3, 5, 6, 4, 2, 10, 100, 7];

// console.log(numbers.sort((a, b) => a - b));


// const letters = ["a", "b", "c", "d"];
// letters.reverse();
// console.log(letters);


// const numbers = [5, 10, 15];
// const sum = numbers.reduce((acc, num) => acc + num, 0);

// // let sum = 0;

// // for (let i = 0; i < numbers.length; i++) {
// //     sum += numbers[i];
// // }

// console.log(sum);

// const ages = [12, 18, 22];
// const isAdultPresent = ages.some((age) => age >= 18);
// console.log(isAdultPresent);

// const scores = [80, 85, 90];
// const allPassed = scores.every((score) => score >= 50);

// console.log(allPassed);

// const numbersA = [10, 20, 30, 40];

// const numbersB = numbersA;

// numbersB[0] = 0;
// numbersA.push(50);

// console.log(numbersA);

// const original = [3, 6, 9];
// const copy = original.slice();
// original.push(10);
// console.log(copy);

// const original = [4, 8, 12];
// const copy = [].concat(original);

// console.log(copy);


// const original = [5, 10, 15];
// const copy = [...original];
// const copy = [5, 10, 15]

// const original = [7, 14, 21];
// const copy = Array.from(original);


// const matrix = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9]
// ];
// console.log(matrix[0][0]); // 1
// console.log(matrix[1][2]); // 6
// console.log(matrix[2][1]); // 8

// console.log(matrix[0][2]);

// const originalArray = [1, { a: 2, b: [3, 4] }, 'hello'];

// // Create a deep copy using structuredClone()
// const clonedArray = structuredClone(originalArray);

// const uniqueNumbers = new Set([10, 2, 3, 3, 4, 4, 5]);
// console.log(uniqueNumbers);


// console.log(uniqueNumbers.values());