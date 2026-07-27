// console.log(add(3,4));

const add =(a,b)=>{
    return a+b;

}
console.log(add(2,4));

// IIFE - Immediately invoked function
(function greet(){
    console.log("hello world");

})()
//Anonymous Function

// Definition:
// An anonymous function is a function without a name.

const greet = function() {
    console.log("Hello");
};

greet();