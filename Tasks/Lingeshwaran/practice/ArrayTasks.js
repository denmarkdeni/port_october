// Task 1: Add 18% GST to every price
// const prices = [100, 250, 400, 999];
// Answer: 
//  [118, 295, 472, 1178.82]
const prices = [100, 250, 400, 999];
const gstPrices = prices.map(price => price * 18 / 100 + price);
console.log(gstPrices);
// Task 2: Keep only the students who passed (marks >= 40)
// const students = [
//   { name: "Arun", marks: 78 },
//   { name: "Priya", marks: 35 },
//   { name: "Karan", marks: 52 },
//   { name: "Divya", marks: 29 } ];
// Answer: 
//  [{ name: "Arun", marks: 78 }, { name: "Karan", marks: 52 }]
const students = [
    { name: "Arun", marks: 78 },
    { name: "Priya", marks: 35 },
    { name: "Karan", marks: 52 },
    { name: "Divya", marks: 29 }
];
const passedStudents = students.filter(student => student.marks >= 40);
console.log(passedStudents);
// Task 3: Find the total price of a cart
// const cart = [
//   { item: "Mouse", price: 499, qty: 2 },
//   { item: "Keyboard", price: 1299, qty: 1 },
//   { item: "Cable", price: 150, qty: 3 }];
const cart = [
// // Total = 2747
    { item: "Mouse", price: 499, qty: 2 },
    { item: "Keyboard", price: 1299, qty: 1 },
    { item: "Cable", price: 150, qty: 3 } ];
    const total = cart.reduce((sum, product) => {
        return sum + (product.price * product.qty);
    }, 0);
console.log(total);
