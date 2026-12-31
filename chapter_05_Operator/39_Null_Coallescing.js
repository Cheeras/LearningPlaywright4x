// let a = null;
// let val = a ?? "Shankar";
// console.log(a);
// console.log(val);

//take a exmple if amul milk is not available we will take Nandini Milk
//it this is null take the default value
//if the response is null take the default value

let amul = null;
let val = amul ?? "Nandini Milk";
console.log(val);

let api_response = null;//if api response is null i will assign some default value
let responsedata = api_response ?? "{}";
console.log(responsedata);

//if the value of the api response is not null it will give the same value 
let api_response1 = "shankar";//if api response is null i will assign some default value
let responsedata2 = api_response1 ?? "{}";
console.log(responsedata2);

