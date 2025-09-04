const student = {
    fullName : "Matin Anwar",
    age : 21,
    cource : "CSE",
    percentage : 7.5,
};

console.log(student.age); //to print only age    second type to perform the same <--- console.log(student["age"]);--->

student["age"] = student["age"] + 1; // to change the value of the variable

student['fullName'] = "Amanika";
console.log(student);

console.log(student);