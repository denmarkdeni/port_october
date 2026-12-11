let people = 10;
let temperature = 30;

if (people >= 1){
    if(temperature >= 30){
        console.log("Turn On the AC");
    }else{
        console.log("Turn Off the AC");
    }
}else{
    console.log("Turn Off the AC");
}

// array

// collection of values
// allows multiple data types
// mutable , accepted duplicated , ordered

const numbers = [23,45,76,34,12,100];
console.log(numbers.length);

// numbers.pop();
// numbers.push(56);
// numbers.shift();
// numbers.unshift(88);

console.log(numbers.slice(2,5));
// console.log(numbers.splice(2 , 0 , 99));
// console.log(numbers.splice(0 , 1));
// console.log(numbers.splice(0 , 3 , 100 , 200));

console.log(numbers.indexOf(100));
console.log(numbers.includes(77));

console.log("hi how are you".split(" "));
console.log(["no" , "thanks" , "bye"].join(" "));

console.log(["no" , "thanks" , "bye"].sort());
console.log(numbers.sort((a,b)=> a-b));

console.log(numbers);

