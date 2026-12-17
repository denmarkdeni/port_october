// functions 
// regular , anonymous , arrow
// callback , higher order

// loop statements

// for, for in , for of , while , do while

// for(initialisation;condition;updation){
//     statements
// }

for(let x = 1; x < 10; x++){
    console.log("state",x);
}
for(let x = 10; x >= 1; x--){
    console.log("number " + x);
}
for(let x = 10; x <= 50; x+=10){
    console.log(`ten ${x}`);
}

const foods = ['rice','wheat','ragi'];
for(let food in foods){
    console.log(foods);
}
for(let food of foods){
    console.log(food);
}
const product = {
    name : "oil",
    price : 300,
    pure : true
}
for(let pro in product){
    // console.log(product);
    // console.log(pro);
    console.log(product[pro]);
}

