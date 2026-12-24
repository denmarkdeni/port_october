const product = {
    name:"Shoes",
    price:5000,
    description:"This is a shoes",
    rating:4.5,
};
console.log("Product Information...");
for(let key in product){
    console.log(`${key}: ${product[key]}`);
};
const fruits = ["Apple", "Banana", "Mango", "Orange", "pineapple"];
for(let fruit of fruits){
    if(fruit.length>=5){
        console.log(fruit);
            break;
    }
}
