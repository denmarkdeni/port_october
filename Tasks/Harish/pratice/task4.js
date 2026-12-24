let students = [
    { name: "Arun", marks: [85, 90, 78] },
    { name: "Bala", marks: [45, 55, 40] },
    { name: "Divya", marks: [95, 92, 98] },
    { name: "Kumar", marks: [30, 25, 35] }
];

// Loop through students
for (let i = 0; i < students.length; i++) {
    let student = students[i];

    // Calculate total
    let total = 0;
    for (let j = 0; j < student.marks.length; j++) {
        total += student.marks[j];
    }

    // Calculate average
    let average = total / student.marks.length;

    // Find grade
    let grade;
    if (average >= 90) {
        grade = "A";
    } else if (average >= 75) {
        grade = "B";
    } else if (average >= 50) {
        grade = "C";
    } else {
        grade = "Fail";
    }

    // Display result
    console.log(`Name: ${student.name}, Total: ${total}, Average: ${average.toFixed(2)}, Grade: ${grade}`);
}