// Task 1: Student Result Management System
// 	Create a JavaScript program to manage student results.
// 	Requirements:
	// 	1. Use a loop to iterate through students.
// 	2. Calculate each student's total and average marks.
// 	3. If average >= 90, grade is A.
// 	4. If average >= 75, grade is B.
// 	5. If average >= 50, grade is C.
// 	6. Otherwise, grade is Fail.
// 	7. Display each student's name, total, average, and grade.
// 	Answer:
let students = [
    { name: "Arun", marks: [85, 90, 78] },
    { name: "Bala", marks: [45, 55, 40] },
    { name: "Divya", marks: [95, 92, 98] },
    { name: "Kumar", marks: [30, 25, 35] }
];
for (let i = 0; i < students.length; i++) {
    let total = 0;
    for (let j = 0; j < students[i].marks.length; j++) {
        total += students[i].marks[j];
    }
    let average = total / students[i].marks.length;
    let grade;
    if (average >= 90) {
        grade = "A";
    }
    else if (average >= 75) {
        grade = "B";
    }
    else if (average >= 50) {
        grade = "C";
    }
    else {
        grade = "Fail";
    }

    console.log("Name:", students[i].name);
    console.log("Total:", total);
    console.log("Average:", average.toFixed(2));
    console.log("Grade:", grade);
    console.log("-------------------");
}
// Task 2: Shopping Cart Management
// 	Create a shopping cart system.
// 	Data:
// Requirements:
	// 	1. Display all product details using a loop.
// 	2. Calculate the total price of each product.
// 	3. Calculate the complete cart value.
// 	4. If cart value >= 50000, apply a 10% discount.
// 	5. If cart value >= 25000, apply a 5% discount.
// 	6. Otherwise, no discount.
// 	7. Display the final payable amount. 
// Answer:
let products = [
    { id: 1, name: "Laptop", price: 50000, quantity: 1 },
    { id: 2, name: "Mouse", price: 500, quantity: 2 },
    { id: 3, name: "Keyboard", price: 1500, quantity: 1 },
    { id: 4, name: "Monitor", price: 12000, quantity: 2 }
];

let cartTotal = 0;
for (let i = 0; i < products.length; i++) {
let total = products[i].price * products[i].quantity;
cartTotal += total;
console.log("Task 2.....")
    console.log("Product:", products[i].name);
    console.log("Price:", products[i].price);
    console.log("Quantity:", products[i].quantity);
    console.log("Total:", total);
    console.log("-------------------");
}

let discount = 0;

if (cartTotal >= 50000) {
    discount = cartTotal * 0.10;
}
else if (cartTotal >= 25000) {
    discount = cartTotal * 0.05;
}

let finalAmount = cartTotal - discount;

console.log("Cart Total:", cartTotal);
console.log("Discount:", discount);
console.log("Final Amount:", finalAmount);
// Task 3: Employee Salary Management

// 	Create an employee salary management system.

// 	Data:
	var employees = [
    { id: 101, name: "Arun", salary: 25000, department: "IT" },
    { id: 102, name: "Bala", salary: 35000, department: "HR" },
    { id: 103, name: "Divya", salary: 45000, department: "IT" },
    { id: 104, name: "Kumar", salary: 18000, department: "Sales" },
    { id: 105, name: "Priya", salary: 55000, department: "IT" }
];

let totalSalary = 0;

let it = 0;
let hr = 0;
let sales = 0;

let highestSalary = employees[0];

for (let i = 0; i < employees.length; i++) {
    console.log("Task 3.....")
    console.log("ID:", employees[i].id);
    console.log("Name:", employees[i].name);
    console.log("Salary:", employees[i].salary);
    console.log("Department:", employees[i].department);

    totalSalary += employees[i].salary;

    // Salary above 30000
    if (employees[i].salary > 30000) {
        console.log("Above 30000:", employees[i].name);
    }

    // 10% Bonus
    if (employees[i].salary > 40000) {

        let bonus = employees[i].salary * 0.10;

        console.log("Bonus:", bonus);
    }

    // Department Count
    if (employees[i].department == "IT") {
        it++;
    }
    else if (employees[i].department == "HR") {
        hr++;
    }
    else if (employees[i].department == "Sales") {
        sales++;
    }

    // Highest Salary
    if (employees[i].salary > highestSalary.salary) {
        highestSalary = employees[i];
    }
console.log("-------------------");
}
console.log("Total Salary:", totalSalary);
console.log("IT Employees:", it);
console.log("HR Employees:", hr);
console.log("Sales Employees:", sales);
console.log("Highest Paid Employee:", highestSalary.name);
console.log("Highest Salary:", highestSalary.salary);
	 