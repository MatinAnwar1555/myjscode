    // string in js

let name = "anika";
let nam = 'aman';

console.log(name.length);                       //use to check the enght of the string 
console.log(nam[0],nam[1],nam[2],nam[3]);       //use to chek the value of the index  (singular index and puraral indices)

 
//template litrals in js
let info = {
    item : "mobile",
    price : 10000,
    brand : "apple",
}
let output = `the item is ${info.item} price is ${info.price} brand name is ${info.brand}`
console.log(output);    // template litrals are easy to implement against print statement very usefull in devlopment


console.log("the item is",info.item ,"price is", info.price ,"brand name is",info.brand);  // normal approch to print the sting value 



// string method in js

// 1. str.toupperUpperCase()  change the string into upper case letter

let fname = "AmAnika";
console.log(fname.toUpperCase());
console.log(fname); //string are mutable means not changeable that way it will not in upper case after function
console.log(fname.toLowerCase());


