class Car {
    // color = 'red';

    #vinNumber;
    constructor(carColor, carBrand, carModel, carVinNumber) {
        this._color = carColor;
        this.brand = carBrand;
        this.model = carModel;
        this.petrol = 0;
        this.#vinNumber = carVinNumber;
    }

    set color(newColor) {
        if (newColor === 'black') {
            console.log('Wrong color');
        } else {
            this._color = newColor;
        }
    }

    get color() {
        return this._color;
    }

    turnOn() {
        console.log(`Car ${this.brand} ${this.model} is turned on`);
    }

    turnOff() {
        console.log(`Car ${this.brand} ${this.model} is turned off`);
    }

    fillPetrol(liters) {
        if ((liters + this.petrol) <= 100) {
            console.log(`${liters} liters of petrol filled`);
            this.petrol += liters;
            console.log(`Now there are ${this.petrol} liters inside`);
        } else {
            console.log('Number of liters in the car should be less then 100');
        }
    }
}


const audi = new Car('white', 'audi', 'TT');
const bmw = new Car('red', 'bmw', 'X3');

audi.color = 'black';

console.log(audi.color);

// audi.turnOn();
// audi.turnOff();
// audi.fillPetrol(20);
// audi.fillPetrol(20);

// audi.fillPetrol(20);

// audi.fillPetrol(20);

// audi.fillPetrol(25);
// bmw.fillPetrol(20);

// audi.turnOn();
// audi.fillPetrol(200);
// audi.turnOff();


// const bmw = new Car();
// bmw.turnOn();
// bmw.fillPetrol(200);
// bmw.turnOff();
// bmw.color = 'blue';
// console.log(bmw.color);
// console.log(audi);


// class Calculator {

//     static PI = 3.14;

//     static add(num1, num2) {
//         return num1 + num2;
//     }

//     static divide(num1, num2) {
//         return num1 / num2;
//     }

// }

// console.log(Calculator.add(4, 4));
// console.log(Calculator.PI);


class Shape {
    constructor(color) {
        this.color = color;
    }

    getColor() {
        console.log(`Color is: ${this.color}`);
    }

    getArea() {
        throw new Error('Method getArea() must be implemented');
    }

    testMethod() {
        console.log('Test method');
    }
}

class Circle extends Shape {
    constructor(color, radius) {
        super(color);
        this.radius = radius;
    }

    getArea() {
        super.testMethod();
        return this.radius ** 2 * Math.PI;
    }

}

class Rectangle extends Shape {
    constructor(color, width, height) {
        super(color);
        this.width = width;
        this.height = height;
    }

    getArea() {
        return this.width * this.height;
    }

}

const circle1 = new Circle('red', 2);
console.log(circle1.getArea());
const rectangle1 = new Rectangle('blue', 10, 20);
console.log(rectangle1.getArea());