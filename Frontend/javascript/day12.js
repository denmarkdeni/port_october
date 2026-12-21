// Array Destructuring 

const students = ["ravi", "ramu", "kani", "siva"];
// let student1 = students[0];
// let [s1 , s2 , s3 , s4] = students;
let [s1 ,, s2 , ...other_students] = students;
// console.log(s4);
console.log(s2);
console.log(other_students);

const players = ["guna" , "david", ...students];
console.log(players);

// rest and spread (...)

// Object 

const movie = {
    title : "doomsday",
    ticket : 200,
    is_worth : false ,
    main_character : "tony"
};

let {ticket , title , budget=5000 , ...others} = movie;
console.log(ticket , title , budget);
console.log(others);

const full_details = {
    budget : 3000000,
    collection : 9800000,
    ...movie
}
console.log(full_details);