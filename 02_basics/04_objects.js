// const tinderUser = new Object();  // singlton object
// console.log(tinderUser)

const tinderUser = {} // non singlton object
tinderUser.id = "abc123"
tinderUser.name = "LoverBoy"
tinderUser.IsLoggedIn = "true"
// console.log(tinderUser)

const regularUser = {
    email: "ErKaram@google.com",
    fullName : {
        userName: {
            firstName: "Karam",
            lastName: "Chand"
        }
    }
}
// console.log(regularUser.fullName.userName.firstName)


//merge objects
const obj1 = { 1: "a",2: "b"}
const obj2 = { 3: "a",4: "b"}
const obj3 = { 5: "a",6: "b"}
// const obj5 = {obj1,obj2,obj3}  // object ke ander object aayega
// console.log(obj5)
// const obj4 = Object.assign({},obj1,obj2,obj3)
const obj4 = { ...obj1, ...obj2, ...obj3} // mostly it is used
// console.log(obj4)

const user = [
    {
        id: 1,
        email: "K@google.com"
    },
    {
        id: 1,
        email: "K@google.com"
    },
    {
        id: 1,
        email: "K@google.com"
    },
    {
        id: 1,
        email: "K@google.com"
    },
    {
        id: 1,
        email: "K@google.com"
    }
]
// console.log(user[1].email)
// console.log(tinderUser)

// console.log(Object.keys(tinderUser))
// console.log(Object.values(tinderUser))
// console.log(Object.entries(tinderUser))

// console.log(tinderUser.hasOwnProperty('id'))
// console.log(tinderUser.hasOwnProperty('isLoggedIn'))


const course = {
    courseName: "js in hindi",
    price:"999",
    courseInstructor: "Karam Chand"
}
//course.courseInstructor

//de-structure
const {courseInstructor: instructor} = course
console.log(instructor)

// Json API
// like object but there is no name of it and in json both key and value in string format but not all value like int ,boolean is not in come in string
{
    "name": "Karma",
    "email": "Karam@google.com",
    "salary": "1000000000"
}

[
    {},
    {}
]