//Do while real time scenari
//Example 1: ATM Menu display 
//Example 1: Banking application – ATM menu

//Imagine a user inserts an ATM card. The application should display the menu at least once.

let choice = 1;

do {

    console.log("Welcome to ATM");
    console.log("1. Check Balance");
    console.log("2. Withdraw Money");
    console.log("3. Deposit Money");
    console.log("4. Exit");

    console.log("Selected Option:", choice);

    // Simulating user selecting Exit
    choice = 4;

} while (choice !== 4);

console.log("Thank you for using ATM");