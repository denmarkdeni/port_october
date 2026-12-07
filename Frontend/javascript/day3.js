// template literals 

let identity = "kishore";
console.log("hi", identity, "how are you ?");
console.log(`hi ${identity} how are you ?`);

// ${} = interpolation

// operators 

// arithmetic  + - * / % **
// assignment = += -= *= /= %=
// comparison > < >= <= == != === !==
// logical && || !
// bitwise & | ~ ^ << >> >>>
// unary ++ --
// ternary ?:

let a = 10;
let c = 5 + a * 3 
c = 10 % 3 * 10 / 5
c = 10 * 3 % 10 / 5
c = 2 * 5 ** 2 ** 2
console.log(c);
// bodmas

a += 10 * 5
a *= 2 + (5 / 2)
a /= 9
console.log(a)

console.log(100 > 50);
console.log(100 < 50);
console.log(50 == 50);
console.log(50 <= 50);
console.log(50 == "50");
console.log(50 === "50"); // strictly
console.log(40 != "40");
console.log(40 !== "40");

// type coercion 

// implicit (js automatic)
// bool => number => string
// explicit (manual)
// Number() , String() , Boolean()

console.log(1 == true);
console.log(2 == true);
console.log(0 != false);
console.log(1 + true + false);
console.log("a" + "b"); // concatenation
console.log(5 + 2); // addition
console.log(5 + "2"); 
console.log(5 + "2" + true); 
console.log("100" - 50 ); 
console.log("a" - 50 ); 

console.log(true && false);
console.log(true || false);
console.log(! false);
console.log(true || false && !true);
