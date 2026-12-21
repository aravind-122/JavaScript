//! 1) function declaration
// It is the most common or traditional way of creating function

//!i)normal function 
//It is a function declared or created using function and specifing function name
// they dont accept any parameters or return any value

// !example 1
// function greet(){
//     console.log("good morning mummy")
// }
// greet()
// greet()


//! example 2
// function add(){
//     let a=20
//     let b=20
//     console.log(a+b)
// }
// add()
// -------------------------------------------------------
// !2 )parameterized function

// It is a type of function which accepts inputs from the user throught parameters
// parameters-are the values sent to the function
// arguments-are the variables which stores arguments

//! example

// function findingPow(x,y){
//     console.log(x**y)
// }
// findingPow(4,5)
// findingPow(2,4)

//! 3)return function

// It is a type of function which sends a value back
// code after returns keyword will not be excuted

//!example 1

// function proposal(){
//     return"i love u mummy"
// }
// let time = proposal()
// console.log(time)

 //! example 2
// function sub(a,b){
//     return a+b
// }
// console.log(sub(10,20))


// ----------------------------------------------------------

//! 2) FUNCTION Expression

// !IF THE FUNCTION ARE STORED IN A VARIABLE THEY ARE REFERRED AS FUNCTION EXPRESSION
// !FUNCTION ARE TREATED LIKE VALUES

//! EXAMPPLE
// let example=function demo(){
//     console.log("mummy")
// }
//! example()

//!i)anonymous function
// !they are the type of function which donot have a fuction name
// !store them in a variable commmonly used as collback function


//! exampple 

// let something=function (){
//     console.log("good morning")
// }
// something()


//! example

// const product=function(a,b){
//     console.log(a*b)

// }
// product(3,5)


// !exampple

// const wish=function(user){
//     return "welcome " + user
// }
// console.log("aravind")
// let output=wish("hanuman")
// console.log(output)
// --------------------------------------------------------------

//! ii)arrow function



//! example
// let food=()=>{
//     console.log("had lunch")
// }
// food()

//! example

// let div=(a,b)=>{
//     console.log(a/b)
// }
// div(2,4)



// !TYPES (BASED ON RETURN FUNCTION)
//! A----EXPLICIT

// let explicit=(a,b)=>{
//     return a+b
// }
// console.log(4,5)



//! B----IMPPLICIT

// let implicit=(a,b)=> a+b
// console.log(implicit(4,5))

// ---------------------------------------------------------

// !behaviours

// !a)single parameter(no need to soecify paranthesis for parameters)


// const asksome=msg=>msg
// console.log(asksome("how are u"))


// !b)no parameter( if there are no parameters then we can replace paranthesis   with underscore(_))

// const hadchai= _ => true
// console.log(hadchai)


// -----------------------------------------------------------------


//! iii) IMMEDIATELY INVOKED FUNCTION EXPRESSION


//! EXAMPLE 1

// (()=>{
//     console.log("good morning ")
// })
// ();



//! example 2

// (function(a,b){
//     console.log(a+b)
// })(10,20);


//! example 3

// (()=>{
//     var trainer="monty";
//     console.log(trainer)
// })();


// exampple 4
// let sum =((a,b)=>{
//     return a+b;
// })(10,20);
// console.log(sum);
// ---------------------------------------------------------------------------
// ! HIGHER ORDER FUNCTION
// ! A function can be called as hof if -


//!  i)function takes another function as a arugument

//1 example 1
// function user(trainer,msg,fn){
//     return fn(trainer,msg,)
// }
// function askQuestion(trainer,msg){
//     console.log("hello" + trainer+" "+msg)
// }
// user("pavan","how r u",askQuestion);


// !example 2

// let add = (a,b) =>a+b;
// let sub = (a,b) =>a-b;
// let mul = (a,b) =>a*b;
// let div = (a,b) =>a/b;

// let calculator=(a,b,fn)=>{
//     return fn(a,b)
// }
// console.log(calculator(10,20,add))
// console.log(calculator(10,20,sub))
// console.log(calculator(10,20,mul))
// console.log(calculator(10,20,div))


// -----------------------------------------------------------
//! ii)function returns another function

// example 1
// function outer(){
//     console.log("outer function executed")
//     return function inner(){
//         console.log("inner function executed")
//     }
// }

// 1st way of exceuted
// let result=outer()
// result()


// 2nd way of executed

// outer()()
// -------------------------------------------------

// example 2
// const qspiders=()=>{
//     let trainer="monty"
//     return()=>{
//         let subject="python"
//         return()=>{
//             let duration=90
//             return()=>{
//                 console.log("hi myself "  +trainer+ " i teach " +subject+ " in " + duration+" days")
//             }
//         }
//     }
// }

// 1st way
// let step1=qspiders()
// let step2=step1()
// let step3=step2()
// step3()


// 2nd way
// qspiders()()()()

// ------------------------------------------------
// example 3

// function lunch(){
//     const restaurant="bawarchi"
//     return function(){
//         return()=>{
//             console.log(restaurant)
//         }
//     }
// }

// 1st way
// let l1=lunch()
// let l2=l1()
// l2()

// 2nd way

// lunch()()()



// -------------------------------------------------------------------

// !FUNCTION CURRYING



//FUNCTION TAKING MULTIPLE ARGUMENTS
// function add1(a,b,c){
//     return a+b+c
// }
// console.log(add1(10,20,30))



//NESTED SERIES OF FUNCTION EACH TAKING SINGLE ARGUMET

// let add2 = a =>b => c=> a + b + c
// console.log(add2(10)(20)(30))

