function Myfun(){
    console.log("K");
    console.log("A");
    console.log("R");
    console.log("A");
    console.log("M");
}
// Myfun();

// function addTwoNumbers(num1,num2){ // num1 and num2 are parameters
//     return num1 + num2;
function addTwoNumbers(num1,num2){ // num1 and num2 are parameters
    return num1 + num2;
    console.log("Karam");  // this line will not be executed because it is after the return statement
}
// console.log(addTwoNumbers(5,10)); // 5,10 are arguments
// console.log(addTwoNumbers(5,"4"));
// console.log(addTwoNumbers(5,"a"));
// console.log(addTwoNumbers(5,null));

function loginUserMessage(username){
    if( username === undefined ){  // if(!username) // this will also work same as username === undefined
        return "Please enter a valid username"
    }
    return `${username} Just logged in`;  // template string and string interpolation
}
// console.log(loginUserMessage("Karam"));
// console.log(loginUserMessage(""));  // this will return " Just logged in" because the username is an empty string
// console.log(loginUserMessage());  // this will return "undefined Just logged in" because the username is undefined



function loginUserMessage(username = "Sibbu"){
    if( !username){   // now it will name execute
        return "Please enter a valid username"
    }
    return `${username} Just logged in`;  
}
console.log(loginUserMessage("Karam"));  
console.log(loginUserMessage());  