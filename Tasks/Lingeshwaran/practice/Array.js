// console.log("Hello, World!");1. Count Elements
const numbers = [10, 20, 30, 40, 50];

// Find the number of elements without manually counting them.
console.log(numbers.length);
// 2. Add Elements
const fruits = ["Apple", "Banana"];

// Add "Mango", "Orange", and "Grapes" to the end of the array.
fruits.push("Mango", "Orange", "Grapes");
console.log(fruits);
// 3. Extract Elements
const numbers1 = [10, 20, 30, 40, 50, 60];

// Extract only [30, 40, 50] without modifying the original array.
console.log(numbers1.slice(2, 5));
// 4. Remove Elements
const languages = ["Python", "Java", "C++", "JavaScript", "PHP"];

// Remove "C++" and "JavaScript" using splice().
console.log(languages.splice(2, 2));
// 5. Find an Element
const names = ["Arun", "Bala", "Dinesh", "Kumar"];

// Find the index of "Dinesh".
console.log(names.indexOf("Dinesh"));
// 6. Check Availability
const skills = ["Python", "Django", "React", "PostgreSQL"];

// Check whether "Django" and "MongoDB" exist in the array.
console.log(skills.includes("Django"));
console.log(skills.includes("MongoDB"));
// 7. Convert Array to String
const words = ["Learn", "Python", "Programming"];

// Convert the array into:
// Learn-Python-Programming
console.log(words.join("-"));

// 8. Convert String to Array
const sentence = "Python Django React PostgreSQL";

// Convert it into:
// ["Python", "Django", "React", "PostgreSQL"]
console.log(sentence.split(" "));
// 9. Sort Numbers
const numbers2 = [45, 5, 100, 20, 9, 80];

// Sort the numbers in ascending and descending order. Remember that default sort() performs string-based sorting.
console.log(numbers2.sort((a, b) => a - b));
console.log(numbers2.sort((a, b) => b - a));
// 10. Insert an Element at a Specific Position
const tasks = ["HTML", "CSS", "JavaScript", "Python"];

// Insert "React" at index 2 without removing any existing elements.
console.log(tasks.splice(2, 0, "React"));
console.log(tasks);