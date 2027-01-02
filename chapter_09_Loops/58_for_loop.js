//for loop syntax
/**
 * for(initialization; condition; updation(increment/decrement)){
 * }
 * 
*/
//for example print numbers from 1 to 10
// you can do with simple console.log for 10 times
// imagin if you want to print numbers from 1 to 1000,
//  it will be very difficult to write console.log for 1000 times.
//  So we use loops to make our work easier and faster.

for(let i=1; i<=10; i++){// you can write ++i or i++ both are same does not matter in this case
    
    console.log(i);
}

//Calculate the total price of items in a shopping cart
let cart = [100, 200, 300, 400, 500];
let totalPrice = 0;
for(let i=0; i<cart.length; i++){
    totalPrice += cart[i];
}
console.log("Total price is: ",totalPrice);

