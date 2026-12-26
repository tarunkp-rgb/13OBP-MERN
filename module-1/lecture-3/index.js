// let a =10;
// // a=a+10;
// a+=10;
// console.log(a);

// let a =4;
// a-=2;

// console.log(a);

// let b=5;
// b*=10;
// console.log(b);

// let c=10;
// c/=10;
// console.log(c);

// let price = 5.292;

// console.log(price.toFixed(2));

// console.log(price.toFixed(1));

// console.log(price.toFixed(0));

// console.log(10/0);


// let result = 10 + 4 * 3 - 2;



// console.log(result);


// ouput ?

// let x = 10;

// x += 5; 
// x *= 2; 
// x -= 4; 
// x /= 2; 

// console.log(x);


// console.log(Math.round(7.5)); 
// console.log(Math.floor(7.5)); 
// console.log(Math.ceil(7.5)); 


// console.log(Math.floor(-2.1));  //-3 
// console.log(Math.ceil(-2.1)); //-2 
// console.log(Math.round(-2.1)); //<0.5 -> round up and >=0.5 round down


// console.log(10/0);

// loose equality
// console.log(2==2);

// console.log(2==3);

// console.log(2=="2");

// console.log(1==true);

// strict equality -> compre the type along with value
// console.log(2===2);
// console.log(2===3);

// console.log(5==="5");


// loose inequality 
// console.log(2!=3);
// console.log(5!="5");


// strict inequality 
// console.log(5!=="5");


// console.log(5<2);

// console.log(6>3);

// console.log(6<=6); //less than or equal to

// let a=5;
// let b=7;
// console.log(a<=b)

// let a=5;
// let b=5;
// console.log(a<=b)


//type casting 

// Implicit type casting 
// Explicit type casting 

// implicit type casting -> type. coercion
// console.log(5+"2"); //52
// // + -> numeric to string 
// console.log(6+"3");

// //-,*,/-> string to number
// console.log(10-"5");

// console.log(6*"3");

// console.log(6/3);

// number and boolean-> boolean -> number
// console.log(1+true);

// explicit type casting 
// let a = "1234";
// let b=3;
// a=Number(a);

// console.log(a+b);

// console.log(Number("abc"));


// 
// let a = 123;
// a=String(a);
// console.log(typeof a);

// 
// let b=1;
// console.log(Boolean(b));

// let c =0;
// console.log(Boolean(c));

// let a ="Hello";
// console.log(Boolean(a));


// falsy value in js 
// false
// 0
// -0
// 0n 
// undefined 
// null 
// "",''
// Nan

// console.log(Boolean(0));
// console.log(Boolean(null));

// condition 


// if(condition){

// }


// if a number is greater than 50 print `number is greater than 50`

// let a=60;
// if(a>50){
//   console.log("number is greater than 50");
// }
    
// predict the output 
// let a = 70;
// if(a<10){
//     console.log("number is less than 10");
//     console.log("hello");
// }
      


//  if(condition){
// }else{

// }


// given number print even in case number is even otherwise odd
let n=5;

if(n%2==0){
    console.log("even");
}else{
    console.log('odd');
}