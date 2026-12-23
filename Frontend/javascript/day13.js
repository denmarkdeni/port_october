
// forEach , map , filter , reduce

// common = iterates the array

// forEach

const fruits = ["apple","orange","mango","grapes"];

let col1 = fruits.forEach((fruit)=> fruit.length);
let col2 = fruits.map((fruit)=> fruit.length);
console.log(col1 , col2);
let col3 = fruits.filter((fruit)=>fruit.length==5);
console.log(col3);

const cities = ["chennai","kerala","karnataka","anthra"];
const new_cities = cities.map((city, idx)=>{
    return city[0].toUpperCase() + city.slice(1,city.length);
});
console.log(new_cities);

const numbers = [23 ,43 ,56 ,67, 19];
const below_50 = numbers.filter((num)=> num < 50);
console.log(below_50);

// reduce => aggragated data(min , max , sum , count , avg)

let total = numbers.reduce((accumulator , num)=> accumulator + num);
let max = numbers.reduce((accumulator , num)=>{
    return accumulator > num ? accumulator : num;
});
console.log(total , max);

