//Part one
//Q1
var str = "123";
var number = Number(str);
console.log(number + 7);

//Q2
function isValid(x) {
    if (x == false)
        console.log("invalid")
    else {
        console.log("valid")
    }
}
isValid(0);

//Q3
for (let i = 1; i <= 10; i++) {
    if (i % 2 == 0)
        continue;
    else {
        console.log(i);
    }
}

//Q4
const numbers = [1, 2, 3, 4, 5];

const evenNumbers = numbers.filter(num => num % 2 == 0);

console.log(evenNumbers);

//Q5
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

const merged = [...arr1, ...arr2];

console.log(merged);

//Q6
const num = 2

switch (num) {
    case 1:
        console.log("Sunday");
        break;
    case 2:
        console.log("Monday");
        break;
    case 3:
        console.log("Tuseday");
        break;
    case 4:
        console.log("Wednesday");
        break;
    case 5:
        console.log("Thursday");
        break;
    case 6:
        console.log("Friday");
        break;
    case 7:
        console.log("Saturday");
        break;
    default:
        console.log("Invalid Day");
}

//Q7
const words = ["a", "ab", "abc"];

const lengths = words.map(word => word.length);

console.log(lengths);

//Q8
function isDivisible(x) {
    if (x % 3 == 0 && x % 5 == 0) {
        console.log("Divisible by both");
    }
    else
        console.log("not divisible by both");
}

isDivisible(15);

//Q9
const square = (x) => x * x;
console.log(square(5));

//Q10
function personInfo({ name, age }) {
    return `${name} is ${age} years old`;
}

const person = {
    name: "John",
    age: 25
};

console.log(personInfo(person));

//Q11
function sum(...numbers) {
    let sum = 0;

    for (let number of numbers) {
        sum += number;
    }

    return sum;
}

console.log(sum(1, 2, 3, 4, 5));

//Q12
function successPromise() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve("Success");
        }, 3000);
    });
}

successPromise().then(result => console.log(result));

//Q13
function largestNumber(arr) {
    return Math.max(...arr);
}

console.log(largestNumber([1, 3, 7, 2, 4]));

//Q14
let user = {
    name: "John",
    age: 30
};

function getKeys(obj) {
    let keys = [];

    for (const key in obj) {
        keys.push(key);
    }

    return keys;
}

console.log(getKeys(user));

//Q15
function split(sentence) {
    return sentence.split(" ");
}

console.log(split("The quick brwon fox"));

//Part two
//Q1 
// both check value not index in arrays, for of supports await which means if there is a logic code
// that takes time it waits for it to be executed first then continues, for each is from the array 
// methods which means it uses a call back function and it doesnt support await which means if there is a logic
// code that takes time it doesnt wait and executes the next line

//Q2
// hoisting is when javascript moves declaration of variables up before executing a line or anything but it is 
// not assigned it is assigned later , var and let and const all do hoisting 
// the temporal dead zone is the part where the code isnt seen for decalaration so it returns an error this
// happens with let and const
//ex:
// var hoisting
console.log(v);
var v = 5;
// let hoisting
//console.log(l);
//let l = 5;
// const hoisting
//console.log(c);
//const c = 5;

//Q3
// == compares the value only, but === compares value and type 

//Q4
// try contains code that can cause an error. If an error occurs, execution goes to catch, it prevents code from
// crashing and error handling its important in promises and async operations

//Q5
// type conversion is when you change the type of variable urself manually like from string to number 
// ex: 
var s = "45";
var n = Number(s);
console.log(n)
// type coercion is when javascript automatically changes the type
// ex:
console.log("10" + 5);

