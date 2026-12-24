let products = [
    { id: 1, name: "Laptop", price: 50000, quantity: 1 },
    { id: 2, name: "Mouse", price: 500, quantity: 2 },
    { id: 3, name: "Keyboard", price: 1500, quantity: 1 },
    { id: 4, name: "Monitor", price: 12000, quantity: 2 }
];

let cartValue = 0;

// 1. Display all product details using loop
for (let i = 0; i < products.length; i++) {
    let product = products[i];

    // 2. Calculate total price of each product
    let totalPrice = product.price * product.quantity;

    // 3. Add to cart value
    cartValue += totalPrice;

    console.log(`ID: ${product.id}, Name: ${product.name}, Price: ${product.price}, Quantity: ${product.quantity}, Total: ${totalPrice}`);
}

console.log(`\nCart Value: ${cartValue}`);

// 4, 5, 6. Calculate discount
let discount = 0;
if (cartValue >= 50000) {
    discount = cartValue * 0.10; // 10% discount
    console.log("Discount Applied: 10%");
} else if (cartValue >= 25000) {
    discount = cartValue * 0.05; // 5% discount
    console.log("Discount Applied: 5%");
} else {
    console.log("Discount Applied: No Discount");
}

// 7. Final payable amount
let finalAmount = cartValue - discount;

console.log(`Discount Amount: ${discount}`);
console.log(`Final Payable Amount: ${finalAmount}`);