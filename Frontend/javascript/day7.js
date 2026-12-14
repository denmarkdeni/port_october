// functions 

function hello(name){
    // console.log("welcome "+name);
    console.log(`welcome ${name}`);
}
hello("gopi");
hello("ramu");

// function name(param1 , param2 , ...){
//     statement;
// }
// name("arg1","arg2",...);

// dynamic typed

// default parameter

function info(firstName,lastName, age=20){
    console.log(`${firstName} ${lastName} is ${age} years old`);
}
info("gopi","krishnan", 23);
info("vel" , "ganesh" ,24);

// return 

function add(num1 , num2){
    return num1 + num2;
    // console.log("hello");
}
// console.log(add()); // NaN
let ans = add(3,4);
console.log(ans);

