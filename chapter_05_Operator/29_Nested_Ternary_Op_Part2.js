//When you have multiple conditions then we will go for the Nested Ternary operator
let balance = 5000;
let withdrawal = 2000;
let isCardActive = true;

let result = !isCardActive ? "Card Blocked" :
             withdrawal <= 0 ? "Invalid Amount" :
             withdrawal > balance ? "Insufficient Balance" :
             "Withdrawal Successful";

console.log(result);


let marks = 82;

let grade = marks >= 90 ? "A Grade" :
            marks >= 75 ? "B Grade" :
            marks >= 60 ? "C Grade" :
            marks >= 35 ? "D Grade" :
            "Fail";

console.log(grade);

let experience = 10;

let level = experience >= 10 ? "Senior Level" :
            experience >= 5 ? "Mid Level" :
            experience >= 2 ? "Junior Level" :
            "Fresher";

console.log(level);