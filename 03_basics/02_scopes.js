// let a = 10
// const b = 20
// var c = 30

// var c = 300
let a = 100
{
    let a = 10
    const b = 20
    var c = 50 // dont use var because it is function scoped and can be accessed outside the block scope

}
// console.log(a) // this will throw an error because a is not defined in the global scope
// console.log(b) // this will throw an error because b is not defined in the global scope
// console.log(c); // this will not return an error because c is defined in the global scope and var is function scoped

// console.log(a) 


function one(){
    let username = "Karam"

    function two(){
        const website = "youtube"
        // console.log(username)
    }
    // console.log(website) // this will throw an error because website is not defined in the global scope
    two()
}
one()

if(true){
    const username = "Karam"
    if(username === "Karam"){
        const website = " youtube"
        // console.log(username + website);
    }
    // console.log(website) // this will throw an error because website is not defined in the global scope
}
// console.log(username) // this will throw an error because username is not defined in the global scope



// ++++++++++++++++++++++ interesting   +++++++++++++++++++++++++++++++

function addOne(num){
    return num + 1
}

// addTwo(5); // this will throw an error because addTwo is not defined in the global scope
const addTwo = function(num){ // this is a function expression and it is not hoisted
    return num  + 2
}
console.log(addTwo(4))