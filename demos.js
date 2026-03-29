// Array creation
let arr1 = [1, 2, 3];
let arr2 = new Array(4, 5, 6);

// Array methods
arr1.push(4);
arr1.pop();
arr2.shift();
arr2.unshift(0);

// Iteration
for(let i = 0; i < arr1.length; i++) console.log("for loop:", arr1[i]);
for(let val of arr2) console.log("for...of:", val);
arr1.forEach(val => console.log("forEach:", val));

// map and filter
let squared = arr1.map(x => x*x);
console.log("map squared:", squared);
let evens = arr2.filter(x => x%2===0);
console.log("filter evens:", evens);

// Objects
let product = {id: 1, name: "Laptop", price: 1200};
console.log(product.name);
console.log(product["price"]);
product.category = "Electronics";
product.price = 1100;
delete product.id;
console.log("Modified product:", product);

// Array of objects
let products = [
    {name:"Laptop", price:1200},
    {name:"Shirt", price:25},
    {name:"Book", price:15}
];

let expensive = products.filter(p => p.price > 100);
let names = products.map(p => p.name);
let total = products.reduce((sum, p) => sum + p.price, 0);
console.log("Expensive:", expensive, "Names:", names, "Total price:", total);