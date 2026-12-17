const user = {
    username: "Karam",
    price : 999,

    welcomeMessage: function(){
        console.log(`${this.username} , welcome to website`)
        // console.log(this);
    }
}
// user.welcomeMessage()
// user.username= "Sibbu"
// user.welcomeMessage()

// console.log(this)

// function chai(){
//     let usename = "Karam"
//     console.log(this.username) // undefined because this is not pointing to user object
// }
// chai()

// const chai = function(){
//    let  username = "Karam"
//     console.log(this.username)
// }
const chai = () => {  // arrow function
   let  username = "Karam"
    // console.log(this)
}
chai()

// const add = (num1,num2) => {  // explicit return isme aapne karli brackets use kiya hai to return likana padega
//        return num1 + num2
// }


//  const add = (num1,num2) => num1 + num2  // implicit return isme aapne brackets use nahi kiya hai to return likana nahi padega
// console.log(add(2,3))


 const add = (num1,num2) => ({username: "Karam"})
console.log(add(2,3))