// // Function declaration 
// sayHi();

// function sayHi() {
//     console.log('Hi');
// }

// function printSum(num1, num2) {
//     let result = num1 + num2;
//     console.log(result);
// }

// function calculateSum(num1, num2) {
//     return num1 + num2;
// }

// let number2 = 40;
// // printSum(10, number2);
// // printSum(20, number2);
// // printSum(50, 100);

// let sum = calculateSum(20, 30);
// console.log(sum);



// // function expression
// // greet();

// const greet = function (name) {
//     console.log('Hello, ' + name);
// }

// greet('TestName');

// // Arrow function

// const add = (num1, num2) => {
//     return num1 + num2;
// }

// const multiply = num => {
//     return num * num;
// }

// const multiply2 = num => num * num;

// console.log(add(10, 10));
// console.log(multiply2(2));


// let min = 10;
// let max = 20;
// console.log(Math.floor(Math.random() * (max - min + 1)) + min);

// function getRandomNumber(min, max) {
//     return Math.floor(Math.random() * (max - min + 1)) + min;
// }

// for (let i = 0; i < 30; i++) {
//     console.log(getRandomNumber(0, 30));
// }


// let globalVariable = 'I am global';

// function someFunction() {
//     let globalVariable = 'I am local';
//     console.log(globalVariable);
//     if (true) {
//         let localLocalVariable = '42142';
//         // console.log(localVariable);
//         console.log(globalVariable);
//     }
// }

// // console.log(localVariable);
// console.log(globalVariable);

// someFunction();


// function greet(username = 'Admin') {
//     console.log(`Hello, ${username}`);
// }

// greet('Mike');

// function sum(num1 = 5, num2 = 10) {
//     console.log(num1 + num2);
// }

// sum(undefined, 10);


// function sum(...numbers) {
//     // console.log(numbers.reduce((total, num) => total + num, 0));
//     let sum = 0;
//     for (let i = 0; i < numbers.length; i++) {
//         sum = sum + numbers[i];
//     }
//     console.log(sum);
// }

// sum(1, 2, 3, 4, 5, 6, 7);
// sum(2, 4, 5);

// function functionWithArgs() {

//     console.log(arguments.length);
//     console.log(arguments);
// }

// functionWithArgs(10, 20, 30);
// functionWithArgs(20);