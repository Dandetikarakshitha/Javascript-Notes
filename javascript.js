//math = bulit-in object that provides a collection of properties and methods


//let x = 3.21;
//let y = 2;
//let z;
//let w = 81;

//methods
//z = Math.round(x);
//z = Math.floor(x);
//z = Math.ceil(x);
//z = Math.trunc(x);
//z = Math.pow(w , y);
//z = Math.sqrt(w);
//z = Math.log(w);
//z = Math.sin(w);       same for cos,tan.abs=absolute ,sign
//let max = Math.max(x, y, w);
//let min = Math.min(x, y, w);
//console.log(max);
//console.log(min);
//console.log(z);


//Random numnber generator

//let randomNum = Math.random() * 6;
//const min = 50;
//const max = 100;
//let randomNum = Math.floor(Math.random() * (max - min))  + min; 

//let randomNum = Math.floor(Math.random() * 100) +1; //random number between 1 and 100
//console.log(randomNum);



//if statements = if a condition is true , execute some code
//      if Not,do something else

//let age =25;
//let age = 14;
//if(age>= 18) {
//  console.log("you are old enought to enter this site");
//}
//else{
//  console.log("you are not allowed")
//}


//checked = property that detrmines the checked state of an HTML checkbox or radio button elemnet

//ternary operator
/*
let age = 21;
let message = age >= 18 ? "You are an adult" : "You are a minor" ;
console.log(message);


 let time = 9;
 let greeting = time < 12 ? "Good Morning!" : "Good Afternoon" ;
console.log(greeting);
*/

//Switches- can be aqn efficient replacement to many else if statements
/*
let day = 7;
switch(day){
    case 1 :
        console.log("it is monday");
        break;
    case 2 :
        console.log("it is tueday");
        break;
    case 3 :
        console.log("it is wednesday");
        break;
    case 4 :
        console.log("it is thursday");
        break;
    case 5 :
        console.log("it is friday");
        break;
    case 6 :
        console.log("it is saturday");
        break;
    case 7 :
        console.log("it is Sunday");
        break;
    default:
        console.log(` ${ day } is not a day `);            
}
*/

//String Methods - allow you to manipulate and work with text (strings)

//let username = "Akshitha" ;
 //console.log(username.charAt(0));
//username = username.indexOf("A");
//username = username.length;
//let username = "  venu kumar";
//username = username.trim(); removes th spaces
//username = username.toUpperCase();
//username = username.toLowerCase();
//username = username.repeat(3);
//username = username.startsWith('');
//username = username.endsWith('');
//console.log(username);
//replaceAll();
//padStart();
//padEnd();


//String slicing - creating a substring from a portion of another string 
     //string.slice(start , end);
/*
const fullName = "venu kumar";
let firstName = fullName.slice(0, 5);
let lastName = fullName.slice(6,11 );
console.log(firstName);
console.log(lastName);
let firstChar = fullName.slice(0,1);
let lastChar = fullName.slice(-1);
console.log(firstChar);
console.log(lastChar);
*/

//Method Chaining - calling one method after another in one continuous line of code
/*
let username = window.prompt("Enter your username:");
username = username.trim().charAt(0).toUpperCase() + username.trim().slice(1).toLowerCase();
console.log(username);
*/


//Logical Operators - used to combine or manipulate boolean values(true or false)
//      AND = && - BOTH THE CONDITIONS ARE TRUE
//      OR = || - ATLEAST ONE CONDITION IS TRUE
//      NOT = !
               //AND
/*               
const temp = 25;
if (temp > 0 && temp <= 30)
{
    console.log("the weather is good")
}
else {
    console.log("the weather is not good")
}
    */
                //OR
/*
const temp = 25;
if (temp < 0 || temp <= 30)
{
    console.log("the weather is good")aksh
}
else {
    console.log("the weather is not good")
}
 */


//WHILE LOOP - repeat some code while some condition is true
/*
let username = "";
while(username == ""){
    username = window.prompt(`enter your username`);
}
console.log(username);
*/


//FOR LOOP - repeat some code a LIMITED amount of time
/*
for(let i=10;i>0;i++){
    console.log(i);
}
    */
/*   
for(let i=10;i>0;i--){
    console.log(i);
}
console.log("HAPPY BIRTHDAY")
*/

//Functions - A section of reusable code
//            Declare code once , use it whenever you want call the function to execute the code
/*function happyBirthday(username , age) {  //parameters
    console.log("Happy Birthday to you");
    console.log("Happy Birthday dear you");
    console.log(`Happy Birthday ${username}`);
    console.log("Happy Birthday to you");
    console.log(`you are ${age} years old`);    
}
happyBirthday("akshitha",18); //arguments
happyBirthday("venu kumar",20);
*/


//variable scope - where a variable is recognized and accessible(local vs global)
// local scope - variable is declared inside the function
/*function fun1(){
    let x = 1;
    console.log(x);
}
function fun2(){
    let x = 2;
    console.log(x);
}
fun1();
fun2();
*/

//global scope - variable is declared outside the functiom
/*let x = 2;
let y = 3;
function fun1(){
    console.log(x);
}
function fun2(){
    console.log(y);
}
fun1();
fun2();
*/

//array - a variable like structure that can hold more than 1 value

let fruits = ["apple", "orange" , "banana"];

//fruits.push("coconut");
//fruits.pop();
//fruits.unshift("mango");
//fruits.shift();
//console.log(fruits);

//let numOfFruits = fruits.length;
//let index = fruits.indexOf("mango");
//console.log(index);
/*
for(let i=0 ; i<fruits.length;i++){
   console.log(fruits[i]);
}
for(let i=fruits.length;i>=0; i--){
   console.log(fruits[i]);
}
   */
/*fruits.sort().reverse();
fruits.sort();
 for(let fruit of fruits){
    console.log(fruit);
 }
    */

//spread operator  - allows an iterable such as an array or string to be expanded into separate elements(unpacks the elements)
/*
let username = "venu kumar";
let letters = [...username].join("-");

console.log(letters);
*/

//rest parameters - (...rest)allows a function work with a variable number of arguments by bundling them into an array
//                  spread = expands an array into separate elements
 //                 rest = bundles separate elements into an array  
/*
 function openFridge(...foods){
    console.log(foods);
}
function getFood(...foods){
    return foods;
}
 const food1 = "pizza";
 const food2 = "burger";
 const food3 = "eggpuff";
 const food4 = "currypuff";
 //openFridge(food1,food2,food3,food4);
const foods = getFood(food1,food2,food3,food4);
console.log(foods);
*/


//callback - a function is passed as an argument to another function
//used to handle asynchronous operations:
//1.reading a file
//2.netwrking requests
//3.interacting with databases
/*
hello(goodbye);

function hello(callback){
    console.log("hello!");
    callback();
}
function goodbye(){
    console.log("goodbye");
}
*/


//forEach() = method used to iterate over the elements of an array and apply a specified function(callback) to each element

// array.forEach(callback)
//elements, array, index are provided
/*
let number = [1,2,3,4,5];
number.forEach(double);
number.forEach(display);

function double(element, index, array){
    array[index] = element * 2;
}
function display(element){
    console.log(element);
}
    */


//.map() = accepts a callback and aplies that function to each element of an array,then return a new array
/*
const numbers =[1,2,3,4,5];

const squares = numbers.map(square);
const cubes = numbers.map(cube);

console.log(squares);
console.log(cubes);
function square(element){
    return Math.pow(element, 2)
}
function cube(element){
    return Math.pow(element, 3)
}
*/


//.filter() = creaes a new array by filtering out elements
/*
let numbers = [1,2,3,4,5,6,7,8];
let evenNums =  numbers.filter(isEven);
console.log(evenNums);

function isEven(element){
    return element % 2 === 0;
}
*/

//.reduce() = reduces the elements of an array to a single value
/*
const prices = [5,30,15,25,17,20];
const total = prices.reduce(sum);

console.log(`$${total.toFixed(2)}`);
function sum(accumulator, element){
    return accumulator + element;
*/



// function declaration = define a reusable block of code thatb performs a specific task
/*
function  hello(){
    console.log("Hello");
}
// function expression = a way to defne function as values or variables

const hello = function(){
    console.log("Hello");
}
hello();

setTimeout(function(){
    console.log("Hello");
},3000);
*/
/*
const numbers = [1,2,3,4,5,6];
const squares = numbers.map(square);
console.log(squares);
function square(element){
    return Math.pow(element, 2);
}
*/
           //     OR
 /*
const numbers = [1,2,3,4,5,6];
const squares = numbers.map(function(element){
    return Math.pow(element, 2);
});

const evenNums = numbers.map(function(element){
    return element % 2 ===0;
});

const evenNum = numbers.filter(function(element){
    return element % 2 ===0;
});

const total = numbers.reduce(function(accumulator, element){
    return accumulator + element ;
});


console.log(squares);
console.log(evenNums);
console.log(evenNum);
console.log(total);
*/


// arrow functions - a concise way to write function expressions good for simple functions that you use only once(parameters) => some code
/*
const hello = (name, age) => {console.log(`Hello ${name}`);
                              console.log(`you are ${age} years old`)};
hello("akshitha", 19);

const numbers = [1,2,3,4,5,6];
const squares = numbers.map((element) => Math.pow(element, 2)
);
console.log(squares);
*/


// object = A collection of related properties and /or methods 
 //          can represent real world objects(people,products,places)
 //          object = {key:value , function()}
/*
const person = {
    firstName: "Akshitha",
    lastName: "Dandetikar",
    age: 19,
    isEmployed: false, 
    sayHello: function(){console.log(`hi i am akshitha`)}
};

console.log(person.firstName);
console.log(person.lastName);
console.log(person.age);
console.log(person.isEmployed);
person.sayHello();

*/

// this = reference to the object where THIS is used (the object depeds on the immediate context)
//     person.name = this.name

/*
const person = {
    firstName: "Akshitha",
    lastName: "Dandetikar",
    age: 19,
    isEmployed: false, 
    sayHello: function(){console.log(`hi i am ${this.firstName}`)},
    eat: () => {console.log(`${this.firstName} age is ${this.age}`)}
}

person.sayHello();
person.eat();

*/

// constructors = special method for defining the properties and methods of objects
/*
function Car(make,model,year,color){
    this.make = make,
    this.model = model,
    this.year = year,
    this.color = color
}
 const  car1 = new Car ("ford", "mustang",2024,"blue");
 console.log(car1.make);
 console.log(car1.model);
 console.log(car1.year);
 console.log(car1.color);
*/

// class = (ES6 feature) provides  a more structured and cleaner way to work with object compared to traditional constructor function
//         ex. static keyword,encapsulation,inheritance
/*
class product{
    constructor(name, price){
        this.name=name;
        this.price = price;
    }
    displayProduct(){
        console.log(`product: ${this.name}`);
        console.log(`product: ${this.price}`)
    }

    calculateTotal(salesTax){
        return this.price + (this.price * salesTax);
    }
}

const salesTax = 0.05;

const product1 = new product("shirt", 19.99);
const product2 = new product("pants", 22.99);

product1.displayProduct();
product2.displayProduct();

const total = product1.calculateTotal(salesTax);
console.log(`total price: $${total.toFixed(2)}`);
*/



//static = keyword that defines properties or methods that belongs to a class itself rather than objects created from that class(class owns anything static,not the object)
/*
class MathUtil{
    static PI = 3.14;

    static getDiameter(radius){
        return radius * 2;
    }
    static getircumferance(radius){
        return 2 * this.PI * radius ;
    }
}
console.log(MathUtil.PI);
console.log(MathUtil.getDiameter(10));
console.log(MathUtil.getircumferance(10));
*/


//inheritance = allows a new class to inherit properties and methods from an existing class(parentm-> child) helps with code reusability
/*
class Animal{
    alive = true;
    eat(){
        console.log(`this ${this.name} is eating`);
    }
    sleep(){
        console.log(`this ${this.name} is sleeping`);
    }
}
class Rabbit extends Animal{
    name = "rabbit";
}
const rabbit = new Rabbit();
console.log(rabbit.alive);
rabbit.eat();
rabbit.sleep(); 
*/



//super = keyword is used in classes to call the constructor or access the properties and methods of a parent(super class)
// this = this object
// super = the parent
/*
class Animal {
    constructor(name, age){
        this.name = name;
        this.age = age;
    }
}
class rabbit extends Animal{
    constructor(name, age, runspeed){
    super(name, age);
    this.runspeed = runspeed;
    }
} 
class fish extends Animal{
    constructor(name, age, swimspeed){
    super(name, age);
    this.swimspeed = swimspeed;
    }
} 

const Rabbit = new rabbit("Rabbit", 1, 25);
const Fish = new fish("fish", 2, 50);
console.log(Rabbit.name);
console.log(Fish.swimspeed);
*/


// getter = special method that makes a property readable
// setter = special method that amakes a property wroteable

// validate and modify a value when reading/writing a property
/*
class Rectangle{

    constructor(width, height){
        this.width = width;
        this.height = height;
    }
    set width(newwidth){
        if(newwidth > 0){
            this._width = newwidth ;
        }
        else{
            console.error("width must be positive number");
        }
    }
    set height(newheight){
        if(newheight > 0){
            this._height = newheight ;
        }
        else{
            console.error("height must be positive number");
        }
    }
    get width(){
        return this._width;
    }
    get height(){
        return this._height;
    }
}

const rectangle = new Rectangle(5, 6);
console.log(rectangle.width);
console.log(rectangle.height);
*/


// destruction = extract values from arrays and objects, then assigns them to variables in a convenient way
//   [] = to perform array destructuring
//   {} = to perform object destructuring

//example
//swap thevalue of two variables
/* let a = 1;
 let b = 2;
 [a, b] = [b,a];
 console.log(a);
 console.log(b);*/
//example2
// swap two elements in array
/*const colors = ["red", "white", "blue", "pink"];
[colors[0], colors[3]] = [colors[3], colors[0]];
console.log(colors);*/
//example 3
// extract values from objects
/*
const person = {
    firstname: "akshitha",
    lastname: "dandetikar",
    age: 19,
}
const {firstname, lastname, age} = person;
console.log(firstname);
console.log(lastname);
console.log(age);
*/


// nested objects = objects inside of other onjects
//           Allows you to represent more complex data structures 
//     child object is enclosed by a parent object
//     person{Address{}, contactInfo{}}
/*
const person = {
    firstname: "akshitha",
    lastname: "dandetikar",
    age: 19,
    address: {
        street: "11-132/2 chandur",
        city: "nalgonds",
        state: "telangana",
    }
}
for(const property in person.address){
    console.log(person.address[property]);
}
*/

//sort() - method used to sort elements of an array in place.
//    sorts elements as strings in lexicological order not alphabetical
//    lexicological = (alphabet+numbers+symbols)  as string
 /*
let fruit = ["apple", "pineapple", "banana", "dragon", "grapes"];

fruit.sort();

console.log(fruit);
*/
/*
let numbers = [1,9,7,8,6,10,4];
numbers.sort((a, b) => (a - b));
console.log(numbers);
let number = [1,9,7,8,6,10,4];
number.sort((a, b) => (b - a));
console.log(number);
*/



//fisher-yates algorith to shuffle an array
/*
const cards = ['a',1,3,6,7,'r','g',8,'h'];
shuffle(cards);
console.log(cards);
function shuffle(array){
    for(let i = array.length - 1; i > 0; i--){
        const random = Math.floor(Math.random() * (i+1));
        [array[i], array[random]] = [array[random], array[i]];
    }
}
*/


// Date object = objects that contains values that represents dates and times 
// these data objects can be changed and formatted
// date(year,month, day, hour, minute, second,ms)
/*const date = new Date();
const year = date.getFullYear();
const month = date.getMonth();
console.log(date);
console.log(year);
console.log(month);
*/



// closures = a function defined inside of another function, the inner function has access to the variables and scope of the outer function
// Allow for private variables and state maintanance 
// used frequently in js frameworks: React, Vue, Angular
/*
function outer(){
    let message = "Hello";
    function inner(){
        console.log(message);
    }
    inner();
}
outer();

*/
//setTimeout = function in javascript that allows you to schedule the execution of a function after an amount of time(milliseconds)
// times are approximate (varies based on the workload of the javascript runtime env.)

// setTimeout(callback, delay);
// clearTimeout(timeoutId) = can cancel a timeout beforebit triggers

//example
//setTimeout(function(){window.alert("Hello")},3000);

/*const timeoutId = setTimeout(function(){window.alert("Hello")},3000);
clearTimeout(timeoutId);
*/


//ES6 MODULE = an external file that contains reusable code that can be imported into other javascript file.Write reusable code for many different apps.
// can contain variables , classes,functions... and more .INtroduced as part of ECMAScript 2015 update



//synchronous = executes line by ine consecutively in a sequential manner
//              code that waits for an operation to complete
/*
console.log("task 2");
console.log("task 3");
console.log("task 4");
*/
//asunchronous = allows multiple operations to be performed concurrently without waiting 
//               Doesnt block the execution flow and allows the program to continue(I/O opertaions, network requests, fetching data)
//               handled with:callbacks,promises,async/await
/*
setTimeout(() => console.log("task1"),3000);
console.log("task 2");
console.log("task 3");
console.log("task 4");
*/

/*
function func1(callback){
    setTimeout(() => {console.log("task1");
                      callback()},3000);

}
function func2(){
    console.log("task 2");
    console.log("task 3");
    console.log("task 4");
}
func1(func2);
*/



//error = an object thatb is created to represent a problem that occus 
//occurs often with user input or establishing a connection

//console.lag("");  it throws an error
//console.log(x);   it throws an erroe like x is not defined
//NETWORK ERRORS
//PROMISE ERRORS
//SECURITY ERRORS

//try {} = ENCLOSES CODE THAT MIGHT POTENTIALLY CAUSE AN ERROR
//catch {} = CATCH AND HANDLE ANY THROWN ERRORS FROM TRY{}
//finally {} = ALWAYS EXECUTES.USED MOSTLY FOR CLEANUP
     //      ex.close files,close connections,release resources
/*
try {
    console.log(x); 
}    
catch(error){
    console.log(error);
} 
console.log("you have reached the end");
*/
/*try{
    const dividend = Number(window.prompt("Enter a dividend: "));
    const divisor = Number(window.prompt("Enter a divisor: "));

    if(divisor == 0){
        throw new Error("you cant divide by zero");
    }
    if(isNaN(divisor) || isNaN(dividend)){
        throw new Error("values must be a number");
    }
    const result = dividend / divisor;
    console.log(result);
}
catch(error){
    console.log(error);
}
console.log("you reached the end");
*/


//DOM - DOCUMENT OBJECT MODEL
//   OBJECT{} that represents the page you see in the web browser and provides you with an API to interact with.
//    web browser constructs the dom when it loads an HTML document,and structures all the elements in atree-like representation.
//   Javascript can access the DOM to dynamically change the text,structure,and style of awebpage

//console.log(document);
//console.dir(document); it prints methods also

//ELEMENT SELECTOR = Methods used to target and manipualte HTML elements
//         THey allow you to select one or multiple HTML elements from the DOM 


//ELEMENT SELECTORS = used to select and manipulate HTML elements thriughout the dom

//1.document.getElementById()  //a single element with specific id
//2.document.getElementsByClassName()  //all elements with specified class name
//3.document.getElementsByTagNameall()    //elements with the specified tag name(else.g.did,package,span)
//4.document.querySelector()  //the element that matches a CSS selector
//5.document.querySelectorAll()  //all elements that matches a CSS selector


//callback Hell = situation in js where callbacks are nested within  other callbacks to the degree where the code is difficult to read.
//  old pattern to handle asynchronous functions
//  use promises + async/await to avoid Callback Hell

/*
function task1(callback){
    setTimeout(() => {
         console.log("task 1 complete");
         callback();
 }, 2000);
   
}

function task2(callback){
    setTimeout(() => {
         console.log("task 2 complete");
         callback();
 }, 1000);
}

function task3(callback){
    setTimeout(() => {
         console.log("task 3 complete");
         callback();
 }, 3000);
}

function task4(callback){
    setTimeout(() => {
         console.log("task 4 complete");
         callback();
 }, 500);
}
*/
/*task1();
task2();
task3();
task4();
console.log("all tasks complete");
*/
/*
task1(() =>{
    task2(() => {
        task3(() => {
            task4(() => console.log("all tasks complete"))
        });
    })
});
*/


//promise = An object that manages asynchronous aperations.
// wrap a promise object around (asynchronous code)
// "I promise to return a value"
// PENDING -> RESOLVED or REJECTED
// now promise(resolve, reject) => (aynchronous code)

// DO THESE CHORES IN ORDER
// 1.WALK THE DOG
// 2.CLEAN THE KITCHEN
// 3.TAKE OUT THE TRASH
/*
function walkDog(){
 return new Promise((resolve, reject) =>{
    setTimeout(() => {
//         resolve("you walk the dog");
      const walkedDog = true;
      if(walkedDog){
        resolve("you walk the dog");
      }   
      else{
        reject("YOU DIDNT WALK THE DOG");
      }    
 }, 2000);

    });
}

function cleanKitchen(){
 return new Promise((resolve, reject) => {
    setTimeout(() => {
//         resolve("you clean kitchen");
      const cleanedKitchen = true;
      if(cleanedKitchen){
        resolve("you clean kitchen");
      }
      else{
        reject("YOU DIDNT CLEAN THE KITCHEN");
      }

 }, 1000);
        });
    }

function takeTrash(){
    
  return new Promise((resolve, reject) => {
      setTimeout(() => {
//         RESOLVE("you take out trash");
        const takenTrash = false;

        if(takenTrash){
            resolve("you take out trash");
        }
        else{
            reject("YOU DIDNT TRASH OUT");
        }

 }, 3000);
});
}

walkDog().then(value => {console.log(value); return cleanKitchen()})
         .then(value => {console.log(value); return takeTrash()})
         .then(value => {console.log(value); console.log("you finished all the chores")})
         .catch(error =console.error(error));

*/


// Aync/Await 
// Async = makes an function return  PROMISE
// await = makes an async function wait for a PROMISE

// Allows you write asynchronous code in a synchronous manner
// Asyncs doesnt have resolve and reject parameters
// Everything after Awaut is places in an event queue

/*
function walkDog(){
 return new Promise((resolve, reject) =>{
    setTimeout(() => {
//         resolve("you walk the dog");
      const walkedDog = true;
      if(walkedDog){
        resolve("you walk the dog");
      }   
      else{
        reject("YOU DIDNT WALK THE DOG");
      }    
 }, 2000);

    });
}

function cleanKitchen(){
 return new Promise((resolve, reject) => {
    setTimeout(() => {
//         resolve("you clean kitchen");
      const cleanedKitchen = true;
      if(cleanedKitchen){
        resolve("you clean kitchen");
      }
      else{
        reject("YOU DIDNT CLEAN THE KITCHEN");
      }

 }, 1000);
        });
    }

function takeTrash(){
    
  return new Promise((resolve, reject) => {
      setTimeout(() => {
//         RESOLVE("you take out trash");
        const takenTrash = false;

        if(takenTrash){
            resolve("you take out trash");
        }
        else{
            reject("YOU DIDNT TRASH OUT");
        }

 }, 3000);
});
}

async function dochores(){

    const walkDogResult = await walkDog();
    console.log(walkDogResult);

    const cleanKitchenResult = await cleanKitchen();
    console.log(cleanKitchenResult);

    const takeTrashResult = await takeTrash();
    console.log(takeTrashResult);

    console.log("you finished all chores");
}

dochores();
*/


// JSON = (JAVASCRIPT OBJECT NOTATION) data-interchange format
//  used for exchanging data between a server and aweb application
//  json files{key:value} or [value1, value2, value3]

//  JSON.stringify() = converts a js object to a json string
//   JSON.parse() = converts a JSON string to a js object
/*
const jsonnames = `["akshitha", "pasanna", "raju", "venu"]`;
const jsonperson = ` {
    "name": "akshitha",
    "age": 19,
    "isEmployed": false,
    "hobbies": ["cooking", "studying"]
}`
const jsonpeople = `[{
    "name": "akshitha",
    "age": 19,
    "isEmployed": false
},
{
    "name": "prasanna",
    "age": 39,
    "isEmployed": true
},
{
    "name": "raju",
    "age": 42,
    "isEmployed": true
},
{
    "name": "veu",
    "age": 21,
    "isEmployed": false
}]`;
//const jsonString = JSON.stringify(names);
//const jsonString = JSON.stringify(person);
//console.log(people);

const parseData = JSON.parse(jsonpeople);
console.log(parseData);
*/
/*
fetch("names.json")
    .then(response => response.json())
    .then(value => console.log(value))
*/
/*
fetch("people.json")
    .then(response => response.json())
    .then(values => values.forEach(value => console.log(value.isEmployed)));
*/


//fetch = function used for makinh http requests to fetch resources(JSON style, data,images,files)
// simplifies asynchronous data fetching in js and used for interacting with APLIS to retrieve and send data asynchronously over the web
// fetch(url ,{option})




















