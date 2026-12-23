// JSON ( object notation)

// data format used to store and transfer.

const coin = {
    name : "Bitcoin",
    type : 'Gold',
    price : 12345690,
    useful : true,
    country : null,
    info : () => {console.log("coin function")}
    // docs
}

coin.info();

let json_coin = JSON.stringify(coin);
console.log(json_coin);
// console.log(json_coin.type);     // can't access
let normal = JSON.parse(json_coin);
console.log(normal.price);

// json rules 
// all keys inside double quotes
// all changed into string
// doesn't accept undefined, function , comments
// accept null , number , boolean , string , array , object
// js -> json ( JSON.stringify())
// json -> js ( JSON.parse())
