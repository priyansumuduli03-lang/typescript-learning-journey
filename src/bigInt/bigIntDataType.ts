console.log(Number.MAX_SAFE_INTEGER);//9007199254740991

console.log(Number.MAX_SAFE_INTEGER + 2);
//output:-9007199254740991
//        9007199254740992
// This means it not a safe integer

//!For large calculation we use the bigInt
//!Why it's need:- if you have large number and you want the exact answer then bigInt is helpful
//!If precision is important, use bigInt
//* where is it used:-Booking System ,Cryptography,

//? How to create a bigInt number
//method:-1
// let bigNumber = 1231414134n
// console.log(bigNumber);     //1231414134n

//method:-2
let bigNumber : bigint = BigInt(1145336773363634n)
console.log(bigNumber);       //1145336773363634n

//!let firstNumber = 100.7n       //!A bigint literal must be an integer.it doesn't accept decimal point.
let firstNumber = 100n
let secondNumber = 50n
console.log(firstNumber/secondNumber);    //2n

// let firstNumber = 100n
// let secondNumber = 50 ❌
//!console.log(firstNumber + secondNumber); 
//? Operator '+' cannot be applied to types 'bigint' and 'number'.

//!Why bigint is introduced?
//*Difference between bigint vs number
//?How to create bigint


