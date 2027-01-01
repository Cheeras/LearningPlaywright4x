let testScore = 60;
switch(true){
    case (testScore>=95):
        console.log("Outstanding - Top Performer - Grade A+");
        break;
    case (testScore>=85):
        console.log("Excellent - Above expectations - Grade A");
        break;
    case (testScore>=75):
        console.log("Good - Meets expectations - Grade B");
        break;

    case (testScore>=55):
        console.log("Below Average - Needs Improvement - Grade D");
        break;
    default:
        console.log("Fail - Unsatisfactory - Grade F");
}