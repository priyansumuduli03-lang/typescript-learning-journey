//!Symbol is primitive data type and its create a unique value

//?Method-01
// let id1 = Symbol();
// let id2  =Symbol();

// console.log(id1 === id2);


// let obj  = {
//   id:1,
//   id:2,   //here the conflict is happens
// }
// console.log(obj.id);

//?Method-02
let id1 = Symbol("id");
let id2  =Symbol("id");

let user = {
  [id1] : 1,
  [id2] : 3
}
//here no conflict is happens  
console.log(user[id1]);   //1
console.log(user[id2]);   //3

//?Method-03
let token : symbol = Symbol("token")

//What is the difference between 'string' and 'Symbol()'

//What is string keys

//*using string keys
let opj  = {
  id:1
}

//?Using Symbol keys 
const id = Symbol("id");
let okj  = {
  [id]:1
}

//!Real-world cases where the Symbol()s are used  
//*"In JavaScript, Symbol() creates a unique and immutable primitive value. We can use it as an object property key to avoid naming conflicts with other properties."

//?"We use Symbol() to create unique object keys and avoid naming conflicts when multiple properties have the same name."

//?Symbol() is immutable in nature 

//!Convertion is possible.

// console.log("ID: " + Symbol()); ❌

//console.log(Symbol("id").toString());   ✅

//!Interview Questions
//What is Symbol()?
//why Symbol is used?
//How to access the Symbol perporties 
