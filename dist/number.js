"use strict";
let number = 34;
//let number : number = "34"❌
console.log(number);
//!Number Data type
let age = 23;
//*age = "Twenty Three"   //showing error This called type safety
console.log(age);
//* Integer(Whole Number)
let marks = 90;
console.log(marks);
let percentage = 80.02;
console.log(percentage);
let temp = -80.02;
console.log(temp);
//!Special Number(NaN,infinity)
//NaN
let dived = 0 / 0;
console.log(dived); //NaN
//Infinity
let divid2 = 10 / 0;
console.log(divid2); //Infinity
//ADD
let a = 45;
let b = 78;
console.log(a + b);
//Substraction
let c = 45;
let d = 78;
console.log(a - b);
//Modulus
let e = 34;
let n = 5;
console.log(e % n);
function add(a, b) {
    return a * b;
}
console.log(add(3, 4));
// console.log(add(3,"4"));❌
