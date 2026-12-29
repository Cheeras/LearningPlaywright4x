//Rule of thumb:
// == --> loose equality (does type coercion, suprising)
// === --> strict equality (no coercion, what you usually want)

console.log(""==0);//empty string is also same zero in JS 
console.log(""===0);//this is false


console.log("0"== 0);
console.log("0" === 0);

console.log(""== "0");//empty string is considered as zero in JS

console.log(""== "");

console.log("" === "0");//false
