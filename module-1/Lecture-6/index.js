// console.log("Hello, World!");


//  A student qualifies if marks are at least 85 and 
//  family income is at most ₹300,000, or marks are at 
//  least 95 regardless of income. Reject invalid marks 
//  and negative income. 
//  Test marks 96 and income ₹500,000 → Eligible.


// marks>95 -> eligible 
// marks>85 && income>30000-> eligible 
// else 
// not eligible

// let marks=86,income=250000;
// if(marks<0 || income<0){
//     console.log("Invalid");
// }
// if(marks>95){
//    console.log("eligble");
// }else if(marks>85 && income>300000){
//   console.log("eligible");
// }else{
//     console.log("Not eligible");
// }


// ternary operator 
// let age = 30;
// let res=age>18?"Eligible":"Not ELigible";
// console.log(res);


// using ternary operator check even and odd
// let num = 20;
// console.log(num%2==0?"Even":"Odd");


// convert this in to ternary 

// let marks = 85;
// let grade;

// if (marks >= 90) {
//     grade = "A";
// } else if (marks >= 75) {
//     grade = "B";
// }else {
//     grade = "F";
// }

// console.log(grade);


// ternary
// let marks=90;
// let grade=marks>=90?"A":marks>=75?"B":"F";
// console.log(grade);


// let marks = 85;
// let grade;

// // if (marks >= 90) {
// //     grade = "A";
// // } else if (marks >= 75) {
// //     grade = "B";
// // } else if (marks >= 60) {
// //     grade = "C";
// // } else if (marks >= 40) {
// //     grade = "D";
// // } else {
// //     grade = "F";
// // }

// // console.log(grade);


// // console.log(
// // marks>=90?"A":
// // marks>=75?"B":marks>=60?"C":
// // marks>=40?"D":"F"
// // );


// // switch case 



// // switch (day) {

// //     case 1:
// //         console.log("Monday");
// //         break;

// //     case 2:
// //         console.log("Tuesday");
// //         break;

// //     case 3:
// //         console.log("Wednesday");
// //         break;

// //     case 4:
// //         console.log("Thursday");
// //         break;

// //     default:
// //         console.log("Invalid Day");
// // }


// // switch(express){
// //   case 1:
// //   case 2:
// //   default:

// // }

// // 1 to 7 day name using switch case 
// // 1->monday
// // 2- tuesday 

// let day=6;
// switch(day){
//     case 1: 
//       console.log("monday");
//       break;
//     case 2:
//       console.log("tueday");
//       break;
//     case 3:
//       console.log("Wednesday");
//       break;
//     case 4:
//       console.log("Thursday");
//       break;
//     default:
//       console.log("invalid day");
// }



// print months names using switch case 



// 

// show weekend and weekdays 
// 1,2,3,4,5-> weekdays
// 6,7-> weekend
// let day =4;
// switch(day){
//     case 1: 
//     case 2:
//     case 3: 
//     case 4:
//     case 5:
//      console.log("Weekdays");
//      break;
//     case 6:
//     case 7:
//      console.log("WeekEnd");
//      break;
//     default:
//      console.log("Invalid day");
// }


// convert it to switch case
// let marks = 85;
// let grade;

// if (marks >= 90) {
//     grade = "A";
// } else if (marks >= 75) {
//     grade = "B";
// } else if (marks >= 60) {
//     grade = "C";
// } else if (marks >= 40) {
//     grade = "D";
// } else {
//     grade = "F";
// }

// console.log(grade);

let marks = 95;
let grade;
switch(true){
    case marks>=90:
      grade="A";
      break;

    case marks>=75:
      grade="B";
      break;

     case marks>=60:
      grade="C";
      break;
    
    default:
      grade="F"
}

console.log(grade);





