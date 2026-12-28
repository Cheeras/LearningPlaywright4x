//=====================================================================
// Topic: All Number types in Javascript
/**
 * In Javascript, numbers are always of type "number"(except BigInt)
 * There is no separate int,float,double ..etc
 * JS uses IEEE 754 double-precision 64-bit binary format.
 * */

//------------------------------------------------------------
//1.INTEGER LITERALS
//------------------------------------------------------------

//Decimal (Base 10) - most common

let decimal = 42;
console.log("Decimal:",decimal);//42

//Binary(Base 2) - starts with 0b or 0B
let binary = 0b1010;
console.log("Binary 0b1010",binary);

//Octal (Base 8) -- Start with 0o or 0O
let octal = 0o52; //42 in decimal
console.log("Octal 0o52 ",octal);

//Hexadecimal (Base 16) - starts with 0x or 0X
let hex=0x2A; //42 in decimal
console.log("Hexadecimal 0x2A",hex) 

//----------------------------------------------------
// 2. FLOATING-POINT LITERALS
//----------------------------------------------------

let float1 = 3.14;
let float2 = -0.5;
let float3 = .5; //valid, but avoid for readability
let float4 = 5. ; //valid, but avoid for readability

console.log("Float 3.14:",float1);
console.log("Float -0.5:",float2);
console.log("Float .5:",float3);
console.log("Float 5.:",float4);

//----------------------------------------------------
// 3. Exponential Notation LITERALS
//----------------------------------------------------
let exp1 = 1.5e3;
let exp2 = 1.5e-3;
let exp3 = 2E10;

console.log("Exponential 1.5e3",exp1);
console.log("Exponential 1.5e-3",exp2);
console.log("Exponential 2E10",exp3);
