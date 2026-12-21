// DECISION MAKING STATEMENT
// IF
let age=18
if(age>=18){
console.log("succesfully completed my work")
}

// if else

let password="123456"
if(password==="1234"){
    console.log("login")
}else{
    console.log("not login")
}


// else if ladder

let marks=85;
if(marks>=90){
  console.log("first rank")
}else if(marks>=85){
    console.log("second rank")
}else if(marks>=50){
    console.log("third rank")
}else{
    console.log("last rank")
}


// nested if

let trainer="rahul"
let bike="ktm"
if (trainer=="rahul"){
    if(bike=="ktm"){
        console.log("ride safely")
    }
}


// switch 

let day=5
switch(day){
    case 1:
        console.log("this is monday")
        break
    case 2:
        console.log("this is tuesday")
        break
    default:
        console.log("every day is holiday")
}