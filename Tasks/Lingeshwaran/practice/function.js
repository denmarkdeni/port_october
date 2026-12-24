function hello(name){
    console.log(`Hello ${name}`);
}
hello("js");
function info(firstName , lastName, age=20){
    console.log(`Name: ${firstName}, ${lastName}, age: ${age}`);
}
info("John", "Doe");
function inf(firstName , lastName,age){
    console.log(`Name: ${firstName}, ${lastName}, age: ${age}`);
}
inf("John", "Doe",30);
function add(num1 , num2){
    return num1 + num2;
}
let ans=add(10,20);
console.log(ans);
