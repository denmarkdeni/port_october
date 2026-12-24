console.log("Hello javascript");
//Convert Array to String
const words = ["Learn", "Python", "Programming"];
console.log(words.join("-"));
//Convert String to Array
const sentence = "Python,Django,React,PostgreSQL";
console.log(sentence.split(","));
//9. Sort Numbers
const numbers = [45, 5, 100, 20, 9, 80];
console.log(numbers.sort((a,b)=>a-b));
console.log(numbers.sort((a,b)=>b-a));

//10. Insert an Element at a Specific Position
const tasks = ["HTML", "CSS", "JavaScript", "Python"];
tasks.splice(2,0,"React");
console.log(tasks);
//6. Check Availability
const skills = ["Python", "Django", "React", "PostgreSQL"];
console.log(skills.includes("Django") && skills.includes("MongoDB"));

//5. Find an Element
const names = ["Arun", "Bala", "Dinesh", "Kumar"];
console.log(names.indexOf("Dinesh"));

//4. Remove Elements
const languages = ["Python", "Java", "C++", "JavaScript", "PHP"];
languages.splice(2,2);
console.log(languages);
//3. Extract Elements
const number = [10, 20, 30, 40, 50, 60];
console.log(number.slice(2,5));

//2. Add Elements
const fruits = ["Apple", "Banana"];
fruits.push("Mango","oranges","grapes");
console.log(fruits);

//1. Count Elements
const num = [10, 20, 30, 40, 50];
console.log(num.length);

