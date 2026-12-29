


// Logical Operator 
// And (&&)
// example 1
// console.log(true && false);
// console.log(false && true);
// console.log(false && false);
// console.log(true && true);


// example 2
// let a = 6,b=8;
// console.log(a>5 && b<10); true

// example 3
// let a=6;
// console.log(4<a && a<10); //true


// OR 
// console.log(true || false);
// console.log(false  || true);
// console.log(false || false);

// let a=5,b=9;
// if(10<a || b>10){
//     console.log("either or both the number is greater than 10");
// }else{
//     console.log("none of the number is greater 10");
// }

// Not operator 
// console.log(!true);
// console.log(!false);

// console.log(!!"");


// console.log(!0);


// **Leap year:** 

// A year is a leap year 
// if divisible by 400, or divisible by 4 but 
// not 100. Test 1900, 2000, 2024 and 2025.

// approach 1
// if(year%400==0){
//     console.log("Year is leap year");
// }
// else if(year%100==0){
//     console.log("Not a leap Year");
// }else if(year%4==0){
//     console.log("Leap Year");
// }else{
//     console.log("Not leap year");
// }

// approach2 
// let year =2000;
// if(year%400==0 || (year%4==0 && year%100!=0)){
//     console.log("year is leap year");
// }else{
//     console.log("Year is not leap year");
// }



// Grant access only when both username and password 
// match predefined values.

// let userName="akah";
// let password = "akash@123";

// let providedUsername="akash";
// let providedPassword ="akash@123";

// if(userName == providedUsername && password==providedPassword){
//     console.log("logedin Successful");
// }else{
//     console.log("Not authorized");
// }


// given three distinct number find the middle one 
// let a=10,b=12,c=15;

// if((b<a && a<c) || (c<a && a<b)){
//     console.log("a is the middle",a);
// }
// else if((a<b && b<c) || (c<b && b<a)){
//    console.log("b is the middle",b);
// }else{
//     console.log("c is the middle",c);
// }

// 
// console.log(null && 0); //nulll

// console.log("akash"&&"vikas"&&"nilay");

// console.log("akash" && null && undefined);


// // 
// console.log(10 || false);


// console.log(10 || 20 || 40 || undefined);

// console.log(null || undefined || 0);


**Simple calculator:** Accept two numbers and one 
operator (`+`, `-`, `*`, `/`). 
Reject unsupported operators and division by zero.

let a =10;
let b=20;
let operator="+";



if(operator=="+"){
    console.log(a+b);
}else if(operator=="-"){
    console.log(a-b);
}else if(operator=="*"){
    console.log(a*b);
}else if(opertor=='/'){
    if(b==0)
      console.log("division by zero");
    console.log(a/b);
}else{
    console.log("Reject unsupported operator");
}


// Switch case & ternary operator 
// Loops


















