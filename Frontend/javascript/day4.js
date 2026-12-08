
// bitwise

// & (bitwise and)

console.log(43 & 34);

// 43 - 101011
// 34 - 100010
//      100010 = 34

// | (bitwise or)

console.log(43 | 34);

// 43 - 101011
// 34 - 100010
//      101011 = 43

// ^ (bitwise xor)

console.log(43 ^ 34);

// 43 - 101011
// 34 - 100010
//      001001 = 9

// ~ (bitwise not)

console.log(~40);
console.log(~-5);

// add 1 , swap symbol

// << (bitwise left shift)

console.log(40 << 2);

// 40 = 101000
        // 10100000 = 160

// >> (bitwise right shift)

console.log(40 >> 2);

// 40 = 101000
//      1010 = 10
     
// >> (bitwise unsigned right shift)

console.log(-40 >>> 2);

// unary

// ++ (increment)

let x = 10;
console.log(x++); // post
console.log(x);
console.log(++x); // pre

// -- (decrement)

let y = 10;
console.log(y--);
console.log(y);
console.log(--y);

// ternary

// condition ? true statement : false statement ;

let age = 19;

age >= 18 ? 
console.log("Adult") :
console.log("Child") ;

// conditional statement 

// if , if else , else if , nested if

let number = 0;

if(number > 0){
    console.log("Positive");
}else if(number < 0){
    console.log("Negative");
}else{
    console.log("Neutral");
}

// score the grade
// above 80 A+
// above 50 B+
// above 30 C+
// below 30 Fail    