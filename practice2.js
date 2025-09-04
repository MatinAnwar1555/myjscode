
// practice question one to print all prime number from one to hundred 


// let prime = 1;

// for(let i = 1; i<= 100; i++ ){
//     if(i %2 === 0){
//         console.log(i);
        
//     }
// }



// question number two to ask user to guess the correct number using the prompt

let gamenum = 3;
let usernum = prompt("guess the number from 1 to 6");
while(gamenum != usernum){

    usernum = prompt("you entered the wrong number, geuss again :");
}
console.log("cong  you guess  the right  number  ");
