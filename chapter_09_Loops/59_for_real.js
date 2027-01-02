// In a banking application print the last 5 transactions of a user
let transactions = [2000,3200,1500,4000,4300, 5000, 6000, 7000, 8000, 9000];
console.log("Total transactions are: ",transactions.length);
console.log("Last 5 transactions are: ");
for(let i=transactions.length-5; i<transactions.length; i++){
    console.log(transactions[i]);
  //  process.stdout.write(transactions[i] + " ");//this is used to print in single line
}

