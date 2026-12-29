// let n=-10;
// if(n<0){
//     console.log("Negative");
// }else{
//     console.log("Positive");
// }


// you will given
// the marks and passing marks is 50 
//  print pass or fail acordingly.

// let marks =60
// if(marks>50){
//     console.log("Pass");
// }else{
//     console.log("fail");
// }


// given two numbers print the maxium 

// let num1 = 70,num2=60;
// if(num1>num2){
//     console.log(num1);
// }else{
//     console.log(num2);
// }

// given a number if it's divisble by 5 then print divisible other not divsible

// let num = 25;
// if(num%5==0){
//      console.log("divisible");
// }else{
//     console.log("Not divsible");
// }

// let var const 


// let a = 20;

//redeclartion 
// let a = 40;


// reassign  and reintilize 
// a=40;



// type casting 
// Implicit type Casting
// explicit type casting (manual type casting) 


// Implicit Type casting:-

// console.log(2=="2"); //true 

// string -> number

// string with number 
// number and string so number will be converted to string 
// console.log(1+"2");
// 1->"1"

// substraction,mulitplication and division -> string is converted to number

console.log(5-"2");


// boolean with number-> boolean -> number 
console.log(2+true);


// Explicit Type Casting:-
// convert 
// let a ="12334";
// // convert it to number
// let num=Number(a);
// console.log(typeof num);

// let x=3;
// String(x)


// console.log([]==[]);


// 



// const x = 15;
// if (x > 5) console.log("A");
// if (x > 10) console.log("B");
// // A, B

// if (x > 5) console.log("A");
// else if (x > 10) console.log("B");

// ABA


// if(a>10){
// //   statement 1 
// }

// if(a>20){
// //  statement 2
// }
// else{
//     // statement 3
// }


// Nested Condition 
// const age = 22;
// const hasLicense = true;
// if (age >= 18) {
//     if (hasLicense) {
//         console.log("Allowed to drive");
//     } else {
//         console.log("License required");
//     }
// } else {
//     console.log("Underage");
// }


// const age = 10;
// const hasLicense = false;
// if (age >= 18) {
//     if (hasLicense) {
//         console.log("Allowed to drive");
//     } else {
//         console.log("License required");
//     }
// } else {
//     console.log("Underage");
// }

// number is divsible by 3 -> fizz
// number is divisible by 5 -> buzz 
// if number is diviible by both 3 and 5 -> fizz buzz

// Nested Condition 
let num=13;
if(num%3==0){
    if(num%5==0){
      console.log("fizz Buzz");
    }else{
        console.log("fizz");
    }
}
else if(num%5==0){
  console.log("buzz");
}
else{
    console.log(num);
}


// 
// **Triangle validity:** Given three positive side lengths, 
// determine whether each pair sums to more than the remaining side. Example: `3, 4, 5` → Valid.
let a =10,b=10,c=15;
 
if(a+b<=c){
  console.log("invalid");
}else if(a+c<=b){
    console.log("invalid");
}else if(b+c<=a){
    console.log("invalid");
}else{
    console.log("valid");
}


a,b > c
a,c >b 
b,c >a


