// use of loops in js



for(let i = 0; i <=5; i++){
    console.log("amanika");         // simple loop program to print the value 5 time 
}



// for loop to print sum of n number 

let sum = 0;
let n = 5;
for(let i = 0; i <= n; i++ ){
    sum = sum + i;
}
console.log("you sum is ",sum);     // the output is 15 explaination is 1 + 2 + 3 + 4 + 5 = 15;



// while loop in js for print some value many time 

let i = 1;
while(i <= 5){
console.log("i =",i);
i++;
}



// do while loop in js <---it runs alteast one time --->

let j = 10;
do{
    console.log("amanika");
    j++;
}while(j <=20);         // it runs 20 time so it print 20 time 



let l = 20;
do{
    console.log("amanika");
    l++;
}while(l <=10);         // it runs 1 time so it print 1 time



// for - of loop in js          used in string and array 

let srt = "amanika";
let size = 0;
for(let i of srt){
    console.log("i =",i);
    size++
}
console.log(size);

// for - in loop in js           used in object of js

let data = {
    fullname : "amanika",
    cgpa : 7.00,
    ispass : true,

}
for(let key in data){
    console.log("key=",key , "value=",data[key]);
    
}
