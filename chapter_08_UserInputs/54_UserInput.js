let num = prompt("Enter a number");//prompt is not node js function it is browser function
// so it will not work in node js environment
num = Number(num);
if (num % 2 === 0) {
    console.log(num + " is an even number");
} else {
    console.log(num + " is an odd number");
}