//students management systems
let students = [
		{ name: "Arun", marks: [85, 90, 78] },
		{ name: "Bala", marks: [45, 55, 40] },
		{ name: "Divya", marks: [95, 92, 98] },
		{ name: "Kumar", marks: [30, 25, 35] }
	];
for (let i = 0; i < students.length; i++) {
    let student = students[i];
    let totalMarks = 0;
    for (let j = 0; j < student.marks.length; j++) {
        totalMarks += student.marks[j];
    }
    let averageMarks = totalMarks / student.marks.length;
    console.log(`Student: ${student.name}, Average Marks: ${averageMarks}`);
}
const passingMarks = 50;
for (let i = 0; i < students.length; i++) {
    let student = students[i];
    let totalMarks = 0;
    for (let j = 0; j < student.marks.length; j++) {
        totalMarks += student.marks[j];
    }
    let averageMarks = totalMarks / student.marks.length;
    if (averageMarks >= passingMarks) {
        console.log(`Student: ${student.name}, Average Marks: ${averageMarks} - Passed`);
    } else {
        console.log(`Student: ${student.name}, Average Marks: ${averageMarks} - Failed`);
    }
}