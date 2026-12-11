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



// function loginUserMessage(username = "Sibbu"){
//     if( !username){   // now it will name execute
//         return "Please enter a valid username"
//     }
//     return `${username} Just logged in`;  
// }
// console.log(loginUserMessage("Karam"));  
// console.log(loginUserMessage());  


// function calculateCartPrice(...num){  // currnetly  ... is rest operator which will take all the arguments and put them in an array called num
//     return num;
// }
// console.log(calculateCartPrice(100,150,200,300));

function calculateCartPrice(val1,val2,...num){
    return num;
}
// console.log(calculateCartPrice(100,150,200,300,1000)); // this will return [200,300] because val1 and val2 are assigned the first two arguments and the rest are assigned to num


const user = {
    username: "Karam",
    prices: 1000,
}

function handleObject(anyObject){
    console.log(`Username is: ${anyObject.username} and price is: ${anyObject.price}`); // this will return "Username is: Karam and price is: undefined" because the price property is not defined in the user object
}
// handleObject(user);  // this will return "Karam" because the username is a property of the user object

// we can also pass an object directly to the function without creating a variable for it
handleObject({      
    username: "Sibbu",
    prices: 9999
})

const myNewArray = [ 100,200,300];
function returnSecondValue(getArray){
    return getArray[1];
}
// console.log(returnSecondValue(myNewArray));
console.log(returnSecondValue([1,3,5])); // we can also pass an array directly to the function without creating a variable for it