// TODO: Create a multiline string using template literals
 let myBio = ` Hello, my name is Bilqees . I am 25 years old . I am a web developer . I love to code and create beautiful websites . I am passionate about learning new technologies and improving my skills . In my free time, I enjoy reading books, watching movies, and spending time with my family and friends . `;
console.log(myBio);

 // TODO: Create a function that uses template literals for HTML generation
 function createUserCard(name ,age ,profession){
    return `<div class = "card">
    <h2>${name}</h2>
    <p>Age: ${age}</p>
    <p>Profession: ${profession}</p>
    </div>`;
 }
 console.log(createUserCard("Bilqees", 25, "Web Developer"));
 console.log(createUserCard("Ali", 30, "Software Engineer"));
// TODO: Convert regular functions to arrow functions
const add = (a,b) => a + b;{
};
const greet = (name) => `Hello, ${name}!`;
console.log(add(7,6));
console.log(greet("Bilqees"));

// TODO: Use arrow functions with array methods
let numbers = [ 60,54,78,97,90];
let doubled = numbers.map(num => num *2);
console.log(doubled);

let evens = numbers.filter(num => num % 2 === 0);
console.log(evens);

let total = numbers.reduce((acc, num) => acc + num , 0);
console.log(total);