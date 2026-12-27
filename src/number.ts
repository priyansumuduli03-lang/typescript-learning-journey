let number : number = 34
//let number : number = "34"❌
console.log(number);

//!Number Data type
let age : number = 23
//*age = "Twenty Three"   //showing error This called type safety
console.log(age);


//* Integer(Whole Number)
let marks:number =90;
console.log(marks);
let percentage:number = 80.02
console.log(percentage);

let temp:number = -80.02
console.log(temp);

//!Special Number(NaN,infinity)
//NaN
let dived: number = 0/0
console.log(dived);     //NaN
//Infinity
let divid2 : number = 10/0
console.log(divid2);        //Infinity

//ADD
let a : number = 45
let b : number = 78
console.log(a + b);

//Substraction
let c : number = 45
let d : number = 78
console.log(a - b);

//Modulus
let e : number = 34
let n : number = 5
console.log(e % n);

function add(a:number,b:number){
  return a*b
}
console.log(add(3,4));

// console.log(add(3,"4"));❌


