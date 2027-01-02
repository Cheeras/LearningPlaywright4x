let retry = 0;
do {
    console.log("Execute a Code!");
    console.log("Retrying... ", retry);
    retry++;
}while(retry < 5);

// What is real time senario of do while loop?
// Answer: When we want to execute a code at least once and then check 
// the condition, we can use do while loop.