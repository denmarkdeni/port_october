let a = 10;
a = 20;
// can not redeclare
// can reassign
// block scope
// hoisting not supported 

const pi = 3.14;
// can not declare and reassign
// block scope
// hoisting not supported

console.log(c);
var c = 30;
// can declare and reassign
// functional scope 
// supported hoisting

d = 40;
// global scope

// function hi(condition){
//     if (condition) {
//         z = 10;
//     }
//     console.log(z)
// }

// data types

// primitive

// string , number , boolean
// undefined , null 
// bigint , symbol

// non primitive

// array[] , object{} , function 

console.log(Symbol(5) == Symbol(5));

// type coercion

console.log(typeof 5);
console.log(typeof 5.6);
console.log(typeof "hi");
console.log(typeof true);
console.log(typeof undefined);
console.log(typeof null);

let value = 5;
console.log(typeof String(value));
console.log(Boolean(value));
console.log(typeof Number("100"));
console.log(typeof Number("ab"));
// falsy values
// 0 , "" , false , undefined , null
// NaN - not a number

// variable constraints
// hoisting , scope
// data types
// type coercion
// falsy values