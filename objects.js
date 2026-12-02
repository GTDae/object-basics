// An object is a collection of named values. Each name and value pair is a property.
const braai = {
  host: "GT",
  guests: 6,
  "main dish": "lamb potjie",
};

// Dot notation is the everyday way to read a property.
console.log(braai.host); // GT

// Bracket notation is needed when the name has a space, or when the name sits in a variable.
console.log(braai["main dish"]); // lamb potjie
const propertyName = "guests";
console.log(braai[propertyName]); // 6

// Properties can be added, changed and removed after the object is created.
braai.dessert = "malva pudding";
braai.guests = 8;
delete braai["main dish"];
console.log(braai); // { host: 'GT', guests: 8, dessert: 'malva pudding' }

// Primitives are copied by value. The function gets its own copy and the original stays put.
function increaseCounterPrimitive(counter) {
  counter += 1;
}

let primitiveCounter = 0;
increaseCounterPrimitive(primitiveCounter);
console.log(primitiveCounter); // 0

// Objects are passed by reference. The function gets a pointer to the same object,
// so a change made inside the function is visible outside it.
function increaseCounterObject(objectCounter) {
  objectCounter.counter += 1;
}

const objectCounter = { counter: 0 };
increaseCounterObject(objectCounter);
console.log(objectCounter.counter); // 1

// Two variables can point at the same object.
const original = { score: 1 };
const sameObject = original;
sameObject.score = 99;
console.log(original.score); // 99

// Reassigning a variable points it at a brand new object. The old object is left alone.
let animal = { species: "dog" };
const firstAnimal = animal;
animal = { species: "cat" };
console.log(firstAnimal.species); // dog
console.log(animal.species); // cat

// The same rule applies to arrays, because an array is a kind of object.
const numbers = [1, 2, 3];
const sameNumbers = numbers;
sameNumbers.push(4);
console.log(numbers); // [ 1, 2, 3, 4 ]
