console.log("Enter the number!");
const data = require('fs').readFileSync(0, 'utf-8');
let num = Number(data);
console.log("Hello",num);

//way to run this file 
//echo "5" | node chapter_08_UserInputs/57_JS_fs.js

//second way to run thie file 
//node chapter_08_UserInputs/57_JS_fs.js 
//Type 15
//Press Enter
//Press Ctrl + D to exit the program
