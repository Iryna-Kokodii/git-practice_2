// const person1 = new Object();
// person1.name = 'User';
// person1.age = 20;

// console.log(person1);


// const person = {
//     name: 'User',
//     age: 22
// }

// console.log(person);

// const userName = person.name;

// console.log(person.name.toUpperCase());
// console.log(person.age);
// console.log(person['age']);

// const person = {
//     name: 'User',
//     age: 22,
//     sayHello() {
//         console.log(`Hello, my name is: ${this.name}`);
//     },
//     sayGoodbye(anotherName) {
//         return (`Goodbye, ${anotherName}`);
//     }
// }

// console.log(person.sayGoodbye('test'));
// person.name = 'AnonUser';
// console.log(person);
// person.phone = '333-333-33';
// console.log(person);

// delete person.age;
// console.log(person);
// console.log(person.sayGoodbye('Harry'));


// const name = 'Peter';
// const age = 30;

// const user = {
//     name,
//     age,
// }

// console.log(user)


// const person = {
//     name: 'Dave',
//     age: 55,
//     address: {
//         street: 'Park Ave.',
//         house: 100,
//         phones: {
//             mobile: '4555535',
//             home: '222-222',
//         }
//     }
// }

// console.log(person.address.phones.mobile);

// let propertyName = 'city';

// const person = {
//     name: 'Dave',
//     age: 55,
//     [propertyName]: 'New-York'
// }

// console.log(person[propertyName]);


// const person = {
//     "user name": 'Dave',
//     'user-address': 'Ukraine'
// }

// console.log(person["user name"]);

// const person = {
//     name: 'Dave',
//     age: 55,
// }

// console.log(person.address?.street);


// const person = {
//     name: 'Dave',
//     age: 55,
//     city: 'Kharkiv',
//     street: 'Naukova',
//     house: 55
// }

// for (const key in person) {
//     console.log(`Key: ${key}, value: ${person[key]}`);
// }


// console.log(person.hasOwnProperty('fsafsafa'));

// let animalPrototype = {
//     type: 'animal',
//     greet() {
//         console.log(`Hello, my name is ${this.name}`);
//     }
// }

// let animalCat = Object.create(animalPrototype);
// console.log(animalCat.type);
// animalCat.name = 'Cat Meow';
// console.log(animalCat);
// animalCat.greet();

// let animalDog = Object.create(animalPrototype);
// animalDog.name = 'Dog dog';
// animalDog.greet();

// console.log(animalCat.__proto__);

// const person = {
//     name: 'Dave',
//     age: 55,
//     city: 'Kharkiv',
//     street: 'Naukova',
//     house: 55
// }

// console.log(Object.keys(person).forEach(key => console.log(key.toUpperCase())));
// console.log(Object.values(person));

// const products = [
//     { name: 'Milk', price: 33 },
//     { name: 'Bread', price: 53 },
//     { name: 'Milk', price: 33 },
//     { name: 'Milk', price: 33 },
//     { name: 'Milk', price: 33 },
//     { price: 33, name: 'Milk' },
// ]

// // products.push({ name: 'Cola', price: 22 });
// // console.log(products);
// for (const product of products) {
//     console.log(product.name);
// }

// const user = {
//     name: "Олександр",
//     age: 32,
//     gender: "чоловік",
//     country: 'Ukraine'
// };
// const { name: userName, age, gender, country = 'USA' } = user;
// console.log(userName); // "Олександр"
// console.log(country)


// function printData({ userName, userAge, userAddress }) {
//     console.log(`Name: ${userName}, Age: ${userAge}, Address: ${userAddress}`);
// }

// function printData(object) {
//     console.log(`Name: ${object.userName}, Age: ${object.userAge}, Address: ${object.userAddress}`);
// }

// const person = {
//     userAge: 22,
//     userName: 'test',
//     userAddress: 'address'
// }

// printData(person);

// printData({ userAddress: 'testAddress', userAge: 44, userName: 'test' });

// const products = [
//     { name: 'Milk', price: 33 },
//     { name: 'Bread', price: 53 },
//     { name: 'Milk', price: 33 },
//     { name: 'Milk', price: 33 },
//     { name: 'Milk', price: 33 },
//     { price: 33, name: 'Milk' },
// ]


// for (const { name, price } of products) {
//     console.log(name);
// }

// const obj1 = {
//     name: 'test',
//     price: 22
// };
// const array2 = [2, 3, 4, 5];

// array1 = array2;

// array2 = [...array1];

// const obj2 = structuredClone(obj1);


// call, apply, bind

// function greet(name) {
//     console.log(`Hello, ${this.name}. My name is ${name} `);
// }

// const person1 = { name: 'Alice' };
// const person2 = { name: 'Bob' };

// greet.call(person1, 'Jake');
// greet.call(person2);

// greet.apply(person1, ['Jake']);

// const greetPerson1 = greet.bind(person1);
// const greetPerson2 = greet.bind(person2);

// greetPerson1('TestName');
// greetPerson2('TestName');


// let myMap = new Map();

// myMap.set('key', 'value1');
// myMap.set('key2', 'value2');

// console.log(myMap);

// console.log(myMap.get('key'));
// console.log(myMap.has('key'));

// myMap.delete('key');
// console.log(myMap);