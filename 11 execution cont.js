// EXECUTION CONTEXT

//! EXAMPLE 1
// var a =10;
// let b =20;
// function example1(){
//     const c=30;
//     console.log(a+b+c)
// }
// example1()

//!EXAMPLE 2

// console.log("start")
// function one(){
//     var name1="mummy"
//     console.log(name1)
// }
// let two=function(){
//     let name2="nanna"
//     console.log(name2)
// }
// const three=()=>{
//     const name3="bangaram"
//     console.log(name3)
// }
// three()
// two()
// one()
// console.log("end")


//! CLOSURES


// console.log("start")
// function outer(){
//     var a=10;
//     let b=20;
//     function inner(){
//         const c=30;
//         console.log(a+c)
//     }
//     inner()
// }
// outer()
// console.log("end")


//! EXAMPLE 

console.log("start") 
function counter(){
    let count=0
    return function(){
        count++
        console.log(count)
    }
}
const increment=counter()
increment()
increment()
console.log("end")