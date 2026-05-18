//https://www.geeksforgeeks.org/javascript/js-prototype/

function Person(name) {
    this.name = name;
}
Person.prototype.sayHello = function () {
    console.log(`Hello, my name is ${this.name}.`);
};
const n = new Person("Sheema");
n.sayHello();

// Working of Prototype in JavaScript
// Every JavaScript object has an internal [[Prototype]] that enables inheritance.
// When a property is accessed, JavaScript first checks the object itself, then looks up the prototype chain until the property is found or reaches null.
// Functions have a prototype property, which is used when they are called as constructors with the new keyword.
// Objects created using a constructor inherit properties and methods from the constructor’s prototype.
// Since all instances share the same prototype, methods are not duplicated, improving memory efficiency.
// Any update to a prototype is reflected in all existing and future instances.

// Creating Constructor Functions
// A constructor function in JavaScript is used to create and initialize objects using the new keyword.


// It defines properties and methods for the object.
// Allows creation of multiple object instances.
// Enables shared behavior through prototypes.

// Person is a constructor function that initializes objects using the name argument and this.
// The sayHello method is added to Person.prototype, making it available to all instances.
// new Person("Sheema") creates a new object with name set to "Sheema".
// Calling sayHello() prints "Hello, my name is Sheema."

// ex2
let a1 = [1, 2, 3, 4, 5]
let a2 = [5, 6, 7, 8, 9]
Array.prototype.sum = function () {
    let sum = 0
    for (let i = 0; i < this.length; i++) {
        sum += this[i]
    }
    return sum
}
console.log(a1.sum())
console.log(a2.sum())

// Prototype Inheritance
// Prototype inheritance is a JavaScript mechanism where objects inherit properties and methods from other objects through the prototype chain.

// Enables shared behavior without duplicating code.
// Uses prototypes to link objects for inheritance.

// Animal is the parent class with a method speak.
// Dog is the child class, which inherits from Animal and overrides the speak method.
// Object.create(Animal.prototype) sets up inheritance so Dog can access Animal methods.
function Animal(name) {
    this.name = name;
}

Animal.prototype.speak = function () {
    console.log(`${this.name} makes a noise.`);
};

function Dog(name) {
    Animal.call(this, name); // Call the parent constructor
}

Dog.prototype = Object.create(Animal.prototype); // Set up inheritance
Dog.prototype.constructor = Dog;

Dog.prototype.speak = function () {
    console.log(`${this.name} barks.`);
};

const dog = new Dog('Rex');
dog.speak(); // Rex barks.