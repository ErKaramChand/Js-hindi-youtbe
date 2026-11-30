// singlton 
//Object.create

//object literals

const mySym = Symbol("mykey")

const jsUser = {
    name : "Karam",
    "full name" : "Karam Chand",
    [mySym] : "mykey",           // important maine ek symbol declare krke use key liya syntax imp
    age : 19,
    location :" Kanpur ",
    email: "babuSibbu@gmail.com",
    isLoggedIn : false,
    lastLogin: ["Monday","Sunday"]
}
// console.log(jsUser[mySym]);

// console.log(typeof mySym);

// console.log(jsUser.name) // 
// // console.log(jsUser."full name"); // can not be acces it like above 
// console.log(jsUser["full name"]); // best way
// console.log(jsUser.age)
// console.log(jsUser["email"]);

jsUser.email = "karam@google.com"  // change the value of object
// console.log(jsUser)

//Object.freeze(jsUser)   // now we can not change the value of jsUser
jsUser.email = "karam@microsoft.com"
// console.log(jsUser["email"]);

jsUser.greeting = function(){
    // console.log("Hello js User");
    console.log(`Hello js User , ${this["full name"]}  `);
    
}
console.log(jsUser.greeting());



