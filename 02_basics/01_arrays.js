// () ->paranthesis , {} ->bracses or karkey braces ,[] ->square bracet


//arrays
//initilization

let arr = [ 3,6,3,"Karam",6]
// console.log(arr[3]);
// console.log(arr[3][2]);
let arr2 = new Array(5,3,2)


//array methods

// arr.push(9)
// arr.push(10)
// console.log(arr);
// arr.pop()
// console.log(arr);

// arr.unshift(9)   // like push and pop but it work on beggining
// arr.shift()
// console.log(arr);

// console.log(arr.includes(6));
// console.log(arr.indexOf(9));    // not present ke liye -1

const newarr = arr.join()
// console.log(newarr);
// console.log(typeof newarr);  // string 

// slice and splice 
console.log("A" ,arr)
const myn1 = arr.slice(1,3); // 0 to n-1
console.log(myn1);

console.log("B",arr);

const myn2 = arr.splice(1,3); // (interview question difference b/w slice and splice)splice change the original array but slice doesnot changes in original arrays and slice(1,n) goes 1 to n-1 but splice(1,n) goes to 1 to n
console.log(myn2);
console.log("C",arr);





