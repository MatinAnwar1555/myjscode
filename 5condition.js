let mode = "dark";
let color;

if(mode === "dark"){        // if condition used to make run single statement form the all condition 
    color = "black";
}
if(mode === "light"){
    color = "white";
}

console.log("the color is :",color);



//<---  if and else condition in js   --->


let age = 25;

if(age >= 18){
    console.log("you can vote");
}   else{
    console.log("you  CANNOT  vote ");
}



//<---  code to find the even number   only from if and else conditiom  --->

let number = 4;

if(number % 2 === 0){
    console.log("its an even number");
}   else{
    console.log("its an odd number ");
}


//<---  make anothier code using if , else_if and else condition --->

let time = "morning";

if (time === "morning"){
    console.log("it morning time");
}else if(time === "lunch"){
    console.log("its a lunch time ");
}else{
    console.log("its dinner time");
}




//<---  turnery operator use to take decision from 3 condition like if else --->


let height = 5.7;
console.log("mimum height requirment is 5 feet")
let result = height < 5 ? "you are collified" : "you are not collified";
console.log(result);