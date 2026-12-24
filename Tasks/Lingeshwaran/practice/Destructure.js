//  Task 1: Student Profile Management
let student = {
    name: "Arun",
    age: 22,
    course: "Python Full Stack",
    marks: [85, 90, 78, 95, 88],
    city: "Chennai"
};
// Requirements:
// 	1. Extract name, age, and course using object destructuring.
// 	2. Extract the first two marks using array destructuring.
// 	3. Store the remaining marks using the rest operator.
// 	4. Create a new student object with an additional property status: "Placed" using spread.
// 	5. Create another array containing the first two marks and all remaining marks using spread.
// 	6. Display the original and updated student objects.
let { name, age, course } = student;
let [mark1, mark2, ...remainingMarks] = student.marks;
let updatedStudent = {
    ...student,
    status: "Placed"
};
let updatedMarks = [mark1, mark2, ...remainingMarks];
console.log("Original Student:", student);
console.log("Updated Student:", updatedStudent);
// Task 2: Employee & Salary Management
// Requirements:
// 	1. Extract id, names, and salary using object destructuring.
// 	2. Extract the first skill and second skill using array destructuring.
// 	3. Store all remaining skills using the rest operator.
// 	4. Create a new object with salary increased to ₹45,000 using spread.
// 	5. Add two new skills (PostgreSQL, Docker) using array spread.
// 	6. Create a new employee object that excludes the id property using object rest.
// 	7. Display all updated information.
let employee = {
    id: 101,
    names: "Divya",
    department: "IT",
    salary: 35000,
    skills: ["Python", "Django", "JavaScript", "React"]
};
let { id, names, salary } = employee;
let [skill1, skill2, ...remainingSkills] = employee.skills;
let updatedEmployee = {
    ...employee,
    salary: 45000
};
console.log("Updated Salary:", updatedEmployee.salary);
let updatedSkills = [
    ...employee.skills,
    "PostgreSQL",
    "Docker"
];
console.log("Updated Skills:", updatedSkills);
let { id: removedId, ...employeeWithoutId } = employee;
console.log("Employee Without ID:", employeeWithoutId);
let finalEmployee = {
    ...updatedEmployee,
    skills: updatedSkills
};
console.log("Final Employee:", finalEmployee);