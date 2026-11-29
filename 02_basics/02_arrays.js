const marvel_Heros = ['Shaktiman','spiderman','balveer']
const dc_Heros = ["Ram","Krishna","Bajrang"]
// marvel_Heros.push(dc_Heros)      // array ke ander dusra arrays
// console.log(marvel_Heros)

// const Total_heros = marvel_Heros.concat(dc_Heros)
// console.log(Total_heros);

const all_heros = [...marvel_Heros , ...dc_Heros] // most use in industrynode qki yaha multipal arrays ko concat kr skte hai

// console.log(all_heros);

const another_arr = [ 1,2,3,[4,5,[7,8]]]
const new_another_arr = another_arr.flat(Infinity) 
// console.log(new_another_arr);

console.log(Array.isArray("Karam"))
console.log(Array.from("Karam"))
console.log(Array.from({name:"Karam"})) // interesting 

let score1 = 100
let score2 = 200
let score3 = 300
console.log(Array.of(score1,score2,score3));




