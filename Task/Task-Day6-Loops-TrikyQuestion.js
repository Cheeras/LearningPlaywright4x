Tricky Question 1
=================
var sum = 0;
for(var i = 1; i <= 5; i++);
    sum += i;
console.log("Sum is: ", sum);

A) 15
B) 6
C) 0
D) Syntax Error

Ans) Syntax Error

Tricky Question 2
=================
let i = 0;
while(i < NaN){
    i++;
}
console.log("Value of i is: ", i);
A) 0
B) 1
C) Infinity
D) NaN

Ans) 0//Need to check on this

Tricky Question 3
=================
let i = 3, count =0;
do {
    count++;
}while(i-- >0);
console.log(count+" "+i);

A) 3 0
B) 4 0
C) 4 -1
D) 3 -1
