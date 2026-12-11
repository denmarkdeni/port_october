// object 

// key value pair
// mutable , ordered , 
// duplicates value allowed , keys not allowed
// can store any data types

const state = {
    name : "tamilnadu", 
    animal : "goat",
    cm : "mr.vijay",
    population : 80000000,
    famous : ["marina","port","agriculture"],
    ministers : {
        sm : "adhav arjun",
        em : "raja mohan",
        fm : "mariya wilson"
    },
    unwanted : null
};

console.log(state.animal);
console.log(state.famous[2]);
console.log(state.ministers.fm);

// console.log(Object.keys(state));
// console.log(Object.values(state));
// console.log(Object.entries(state));

state.revenue = "12 lakh crore";
state.animal = "elephant";
delete state.unwanted;

console.log(state);
    