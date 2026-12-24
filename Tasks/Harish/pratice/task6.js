let student = {
    name: "Arun",
    age: 22,
    course: "Python Full Stack",
    marks: [85, 90, 78, 95, 88],
    city: "Chennai"
};

// 1. Extract name, age, and course using object destructuring
let { name, age, course } = student;

// 2. Extract the first two marks using array destructuring
// 3. Store the remaining marks using the rest operator
let [mark1, mark2, ...remainingMarks] = student.marks;

// 4. Create a new student object with an additional property status: "Placed" using spread
let updatedStudent = { ...student, status: "Placed" };

// 5. Create another array containing the first two marks and all remaining marks using spread
let allMarks = [mark1, mark2, ...remainingMarks];

// 6. Display the original and updated student objects
console.log("Name:", name);
console.log("Age:", age);
console.log("Course:", course);
console.log("First Two Marks:", mark1, mark2);
console.log("Remaining Marks:", remainingMarks);
console.log("All Marks:", allMarks);
console.log("Original Student:", student);
console.log("Updated Student:", updatedStudent);

