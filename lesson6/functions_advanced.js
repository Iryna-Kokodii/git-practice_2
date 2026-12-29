// // Callback

// // HoF

// // function hof(callback, name) {
// //     console.log('Inside HOF');
// //     callback(name);
// // }

// // function sayHi(name) {
// //     console.log(`Hi, ${name}`);
// // }

// // function sayBye(name) {
// //     console.log(`Bye, ${name}`);
// // }

// // hof(sayHi, 'John');

// // hof(sayBye, 'David');

// // function processPayment(onSuccessCb, onFailureCb, paymentId) {
// //     const isPaymentSuccess = false;

// //     if (isPaymentSuccess) {
// //         onSuccessCb(paymentId);
// //     } else {
// //         onFailureCb(paymentId);
// //     }

// // }

// // function onPaymentSuccess(id) {
// //     console.log(`Payment ${id} is successful`);
// // }

// // function onPaymentFailure(id) {
// //     console.log(`Payment ${id} is failed`);
// // }

// // let id = String(Math.random()).slice(2, 9);

// // processPayment(onPaymentSuccess, onPaymentFailure, id);

// // let array = [10, 20, 30, 40];

// // array.forEach((number) => {
// //     console.log(number);
// // })

// // function counter() {
// //     let count = 1;

// //     return function () {
// //         return count++;
// //     }
// // }

// // function counterTest() {
// //     let count = 1;
// //     return count++;
// // }


// // let counter1 = counter();
// // let counter2 = counter();

// // console.log(counter1());
// // console.log(counter1());
// // console.log(counter1());
// // console.log(counter1());
// // console.log(counter2());
// // console.log(counter1());


// // function multiplier(factor) {
// //     return function (number) {
// //         return number * factor;
// //     }
// // }

// // const double = multiplier(2);

// // const triple = multiplier(3);

// // const quadruple = multiplier(4);

// // console.log(double(10));
// // console.log(double(20));

// // console.log(triple(10));

// // console.log(quadruple(20));

// // function countToTen(startValue) {
// //     for (let i = startValue; i <= 10; i++) {
// //         console.log(i);
// //     }
// // }

// // countToTen(5);


// // function countToTenRecursion(startValue) {
// //     if (startValue <= 10) {
// //         console.log(startValue);
// //         countToTenRecursion(++startValue);
// //     }
// // }
// // countToTenRecursion(6);


// // function traverse(node) {
// //     console.log(node.value);
// //     node.children.forEach(child => {
// //         traverse(child); // Рекурсивний виклик для кожного дочірнього вузла
// //     });
// // }


// // const tree = {
// //     value: 1,
// //     children: [
// //         {
// //             value: 2,
// //             children: []
// //         },
// //         {
// //             value: 3,
// //             children: [
// //                 {
// //                     value: 4,
// //                     children: []
// //                 },
// //                 {
// //                     value: 5,
// //                     children: []
// //                 }
// //             ]
// //         }
// //     ]
// // };

// // traverse(tree);

// // function Book(title, year) {
// //     this.title = title;
// //     this.year = year;
// //     this.printData = function () {
// //         console.log(`${this.title}, ${this.year}`);
// //     }
// // }

// // const book1 = new Book('Book one', '2002');
// // const book2 = new Book('Book two', '2010');

// // book1.printData();
// // book2.printData();


// // IIFE

// // (function sayHello(name) {
// //     console.log(`Hello, ${name}`);
// // })('Oleksandr');


// // function outerFunction() {
// //     const outerVariable = 'I am an outer variable';

// //     function innerFunction() {
// //         console.log(outerVariable);
// //     }

// //     innerFunction();
// // }

// // outerFunction();

// function divide(number1, number2) {
//     if (number2 === 0) {
//         throw new Error('Dividing by zero is not possible');
//     } else {
//         return number1 / number2;
//     }

// }


// try {
//     console.log(divide(10, 0));
//     console.log('Test 1')
// } catch (e) {
//     console.log(e.message);
// } finally {
//     console.log('Finally');
// }


// console.log('Test');


