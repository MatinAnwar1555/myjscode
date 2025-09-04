let marks = 100;
let Grade;

if(marks >= 90 && marks <=100){
    Grade = "A";
}else if(marks >= 70 && marks <=89){
    Grade = "B";
}else if(marks >= 60 && marks <=69){
    Grade= "C";
}else if(marks >= 50 && marks <=59){
    Grade = "D";
}else{
    Grade= "F";
}
console.log("according to your marks, your grade is : ",Grade);