
// initialisation;
// while(condition){
//     statements;
//     updation
// };

let i = 1;
while(i <= 10){
    console.log(i);
    i++;
}

let j = 100;
while(j >= 10){
    console.log(j);
    j -= 10
}

// let usr;
// let pwd;
// let crt_usr = "admin";
// let crt_pwd = "admin123";

// while(!(usr == crt_usr) || !(pwd == crt_pwd)){
//     console.log("retry");
// }
// console.log("login success");

// break , continue 

for(let i = 1; i <= 10 ; i++){
    if(i == 6){
        // break;
        continue;
    }
    console.log(i);
}

const fruits = ["apple","orange","fig","date","pineapple"];
// console.log(fruits[4]);
for(let fruit of fruits){
    if(fruit.length >= 5){
        console.log(fruit);
        break;
    }
}

const product = {
    name : 'Nike Shoes',
    price  : 5000,
    description : "best shoes in india",
    rating : 4.5
}
console.log("Product Information")
for(let key in product){
    console.log(`${key} : ${product[key]}`);
}