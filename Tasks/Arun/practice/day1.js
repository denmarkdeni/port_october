const prices = [100, 250, 400, 999];
const gst=18;
gst_price=prices.map(price=>price+(price*gst)/100);
console.log(gst_price);

const students = [
  { name: "Arun", marks: 78 },
  { name: "Priya", marks: 35 },
  { name: "Karan", marks: 52 },
  { name: "Divya", marks: 29 }
];
pass_student=students.filter(student=> student.marks >= 40);
console.log(pass_student);

const cart = [
  { item: "Mouse", price: 499, qty: 2 },
  { item: "Keyboard", price: 1299, qty: 1 },
  { item: "Cable", price: 150, qty: 3 }
];
total_price=cart.reduce((sum,cartes)=> sum+cartes.price*cartes.qty,0);
console.log(total_price);

const students = [
  { name: "Arun"},
  { name: "Priya"},
  { name: "Karan"},
  { name: "Divya" }
];

  const josn_student=JSON.stringify(students);
  console.log(josn_student);
  const normal=JSON.parse(josn_student);
  console.log(normal);



  