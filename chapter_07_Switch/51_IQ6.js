let x = 10;
switch(x){
    case 10:
        let b1 = 1;
        console.log("b1 value is " + b1);
        break;
    case 10://same case value is not allowed in java but in case of javascript it is allowed but only the first case will be executed 
        let b2 = 2;
        console.log("b2 value is " + b2);
        break;
    default:
        console.log("No match");    

}