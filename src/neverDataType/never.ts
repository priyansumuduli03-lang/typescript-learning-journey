//'never' datatype
//!Function never finish
//Example:-1

// function throwError(message: string):never{
//   throw new Error(message);
 
// }
// throwError("404 Error")   //Error: 404 Error
//!In TypeScript, the 'never' data type will return an error or it will go into an infinite loop.

//Example:-2
// function infinityLoop():never {
//   while(true){
//     console.log("Running...");
    
//   }
// }
// infinityLoop()     //Running...

//'void' example

//!void means nothing return
function greet():void{
  console.log("Hello");     //Hello
  
}
const result =  greet();
console.log(result);    //undefined
