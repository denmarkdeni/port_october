function info(firstName, lastName) {
    return firstName + " " + lastName;
}
info("Harish", "Kumar");
function info(){
    return "Harish Kumar";
}
info();
function info(firstName, lastName, age) {
    console.log(`My name is ${firstName} ${lastName} and I am ${age} years old.`);
}
info("Harish", "Kumar", 25);
//default parameters
function info(firstName, lastName, age=25) {
    console.log(`My name is ${firstName} ${lastName} and I am ${age} years old.`);
}
info("Harish", "Kumar");
info("Harish", "Kumar", 30);
//return statement
function info(firstName, lastName, age) {
    return `My name is ${firstName} ${lastName} and I am ${age} years old.`;
}
console.log(info("Harish", "Kumar", 25));