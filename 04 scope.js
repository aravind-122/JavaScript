//1 global scope


// var a=10;
// let b=20;
// const c=30;
// accesing direct
// console.log(a)
// console.log(b)
// console.log(c)


// accesing inside a function


// function demo1(){
//     console.log(a)
//     console.log(b)
//     console.log(c)
// }
// demo1()
// {
//     console.log(a)
//     console.log(b)
//     console.log(c)
// }


// global and script
//  only the variable declared using var keyboard are accesing through window object


// console.log(window.a)
// console.log(window.b)
// console.log(window.c)

                                        


// 2 local scope
 //   even though the variable declared inside the block which is inside a function let and const cant be accesing the block which is inside the function .Therefore only var keyboard belongs to local / function scope.


// function demo2(){
 //   {
//     var sub1="html"
//     let sub2="css"
//     const sub3="js"
//   }

//     console.log(sub1)
//     console.log(sub2)
//     console.log(sub3)
// }
// demo2()


 // accessing outside the function


// console.log(sub1)
// console.log(sub2)
// console.log(sub3)


// 3 block scope


// {
//     var name1="mummy"
//     let name2="nanna"
//     const name3="bangaram"
//     console.log(name1)
//     console.log(name2)
//     console.log(name3)

// }
//     console.log(name1)
//     console.log(name2)
//     console.log(name3)
