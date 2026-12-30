//When you want to have multiple conditions
let age1 = 26;
//there are 2 things
// this person has 2 conditions
// if my age > 18 he is will go to goa
//else should not goto goa
// if drink > 25 yes else no

//let consider a scenario in e commerce application where you have discount on cart amoutn

//cartamount >=10000 - 30% dicount
//cartamount >=5000 - 20% dicount
//cartamount >=2000 - 10% dicount
//else no discount

let cartAmount = 10000;
let discount = cartAmount >= 10000 ? "30% discount":
               cartAmount >= 5000 ? "20% discount":
               cartAmount >= 2000 ? "10% discount": 
               "No discount";
//lets consider another scenarion ticket price based on the age 
/**
 * Age below 5 - free
 * Age between 5-17 - 100
 * Age between 18-59 - 200
 * Age 60 and above - 120
 * 
 * */ 

let age = 4;
let ticketPrice = age < 5 ? "Free":
                  age <= 17 ? "₹100":
                  age <=59 ? "₹200":
                  "₹120";
console.log(ticketPrice);