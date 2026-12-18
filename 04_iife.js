// Immediately Invoked Function Expression (IIFE)

(function chai(){  // named IIFE
    console.log("DB Connected")
})();

( (name) =>{  
    console.log(`Db connected two ${name}`)
})("Karam")

