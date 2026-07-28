<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <script> 
let student = {
    id: 1,
    name: "Inas",
    age: 16,
    grade: 10,
    address: {
        city: "Addis Ababa",
        country: "Ethiopia",
        street: "Bole"
    },

    // Object method using this
    introduce: function () {
        console.log(`My name is ${this.name} and I am in grade ${this.grade}.`);
    },

    updateGrade: function (newGrade) {
        this.grade = newGrade;
    }
};


// Display object keys and values
console.log("Keys:");
console.log(Object.keys(student));

console.log("Values:");
console.log(Object.values(student));


// Add new student details
student.email = "inas@email.com";
student.phone = "0912345678";

console.log(student);


// Update student details
student.name = "Inas Seifu";
student.updateGrade(11);

console.log(student);


// Delete unnecessary property
delete student.phone;

console.log(student);


// Use object method
student.introduce();


// Destructuring
let { name, age, grade } = student;

console.log(name);
console.log(age);
console.log(grade);


// Spread operator to copy object
let studentCopy = {
    ...student,
    name: "Sara"
};

console.log("Original Student:", student);
console.log("Copied Student:", studentCopy);


// Convert object to JSON
let studentJSON = JSON.stringify(student);

console.log(studentJSON);


// Convert JSON back to object
let convertedStudent = JSON.parse(studentJSON);

console.log(convertedStudent);


// Freeze selected object
let schoolRules = {
    attendance: "Required",
    uniform: "Mandatory"
};

Object.freeze(schoolRules);


// Trying to modify frozen object
schoolRules.uniform = "Optional";

console.log(schoolRules);
    </script>
</body>
</html>
