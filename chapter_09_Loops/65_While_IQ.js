let attemps = 0;

while(attemps < 3){
    console.log("Attempts: ", attemps);
    attemps++;          
}

//Best exmple for While loop 
//Real-time examples
//Example 1: Banking application – ATM PIN verification
//Imagine a user enters an incorrect PIN. The application allows up to three attempts.
let attempts = 0;
let correctPIN = 1234;
let enteredPIN = 1111;

while (attempts < 3 && enteredPIN !== correctPIN) {

    attempts++;

    console.log("Incorrect PIN");
    console.log("Remaining Attempts:", 3 - attempts);

    // Simulating the next PIN entry
    enteredPIN = attempts === 2 ? 1234 : 1111;
}

if (enteredPIN === correctPIN) {
    console.log("Login Successful");
} else {
    console.log("Account Temporarily Locked");
}