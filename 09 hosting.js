// HOSTING
// IT IS DEFAULT MECHANISM
// IT IS A PPROCESS OF MOVING THE DECLARATION OF VARABILES AND FUNCTIONS ARE MOVED TO THE TOP OF THEIR SCOPE

// VARIABLES
// debugger;
// console.log("start");
// var a = 10;
// let b = 20;
// const c = 30;
// console.log("end");

// EXAMPLE 1

// function demo1(){
// console.log("start");
// var a = 10;
// let b = 20;
// const c = 30;
// console.log("end");
// }
// demo1()


// EXAMPLE FOR VAR
// function demo1(){
//     console.log(a);
//     var a= 10;
// }
// demo1()


// EXAMPLE FOR LET

// function demo2(){
//     console.log(b)
//     let b=20;

// }
// demo2()



// EXAMPPLE FOR CONST

// function demo3(){
//     console.log(c)
//     const c=30;
// }
// demo3()



// FUNCTIONS

// NORMAL FUNCTION
// HOSTING IS DONE AND ITS INITIAL VALUE IS ENTIRE FUNCTION DUEE TO THE I CAN THE FUNCTION EVEN BEFORE ITS DECLARATION

console.log("start")
something()
function something(){
    console.log("nothing")

}
console.log("end")



// function exppression

// var
// HOSTING IS DONE AND THE VALUES ALLOCATED IS UNDEFINED DUE TO WHICH ACCESING BEFORE DECLARATION THROWS AN ERROR
console.log("start")
 exp1()//undefined
var exp1=()=>{
    console.log("good morning")
}
console.log("end")


// let 
// HOSTING IS DONE AND THE VALUE IS NOT INITIALISED DUE TO THE WHICH ACCESING BEFORE DECLARATION THROWS AN ERROR

console.log("start")
exp2()//value unavailable
let exp2=()=>{
    console.log("good afternoon")
}
console.log("end")


// const
// HOSTING IS DONE AND THE VALUE IS NOT INITIALISED DUE TO THE WHICH ACCESING BEFORE DECLARATION THROWS AN ERROR



console.log("start")
exp3()//value unavailable
let exp3=()=>{
    console.log("good evening")
}
console.log("end")







//!--------------------------------------------------------------------------------------------
 ///////////////////////////////////////ended////////////////////////////////////////////////////////////////
//! -------------------------------------------------------------------------------------------

//!Hoisting :
// is a default mechanism in which the declarations of
// variables and functions are moved to the top of the scope.
// If memory is allocated to the variables even before we
// reach till that line then hoisting is done.

//*Example 1:
// function demo() {
//     console.log("Start")
//     var a = 10;
//     let b = 20;
//     const c = 30;
//     console.log("End")
// }
// demo()


//*Example 2: var keyword
// Hoisting is done for var keyword and its initial value is
// undefined

// function demo1() {
//     console.log(a);
//     var a = 10;
// }
// demo1()


//*Example 3: let keyword
// Hoisting is done but the value is not initialized or unavailable
// (because of TDZ) due to this accessible before their declaration
// will return an error

// function demo2() {
//     console.log(b); // Uncaught ReferenceError: Cannot access 'b' before initialization
//     let b = 20;
// }
// demo2()


//*Example 4: const keyword
// Hoisting is done but the value is not initialized or unavailable
// (because of TDZ) due to this accessible before their declaration
// will return an error

// function demo3() {
//     console.log(c); // Uncaught ReferenceError: Cannot access 'c' before initialization
//     const c = 20;
// }
// demo3()