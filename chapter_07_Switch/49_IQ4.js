let testScore =60;
switch(true){
    case (testScore>=95):
        console.log("Outstanding - Grade A+");
        break;
    case (testScore>=85):
        console.log("Excellent - Grade A");
        break;
    case (testScore>=75):
        console.log("Good - Grade B");
        break;
    case (testScore>=65):
        console.log("Average - Grade C");
        break;
    case (testScore>=55):
        console.log("Below Average - Grade D");
        break;
    case (testScore>=45):
        console.log("Poor - Grade E");
        break;
    default:
        console.log("Fail - Unsatisfactory - Grade F");
}