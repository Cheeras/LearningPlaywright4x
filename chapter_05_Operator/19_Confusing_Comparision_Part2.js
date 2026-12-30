//Rule of thumb:
// == --> loose equality (does type coercion, suprising)
// === --> strict equality (no coercion, what you usually want)

console.log(" - Confusion Comparision in JS");

//-----------------2. null and undefined ---------------------

console.log(null == undefined); //true - special rule in  ==

console.log(null === undefined); //false - different types

console.log(null == 0);// flase - null only == undefined/null
console.log(null >= 0);//true - coerce null to 0
console.log(null > 0);// flase

console.log(null == 0 || null > 0);//false - but null >=0 is true

