//=============================================
//Topic: null vs undefined in Javascript
//=============================================

/**
 * SIMPLE DEFINITION
 * 
 * undefined --> A variable exists, but it has not been assigned any value yet. JavaScript itself sets this 
 *               automatically
 * 
 * null --> A variable exists, but the developer explicitly assigs "no vlaue" or "empty" It is intentional 
 * absence of any value.
 * 
*/

var x;//variable exists but name is not assigned 
//Just like just born baby - how we will call it as baby of anjali or baby of Kavya of something like this 
//correct
//console.log(x);//undefined
let userName; //declared but not assinged then it is undefined
//console.log(userName);

//console.log(typeof userName);

//function definition

function greet(){
    // no return statement
    console.log("Greet function")
    return "Greet";
}
//function calling
console.log(greet());
//if the function does not return any value it will default return as undefined

let y;
y=10;
console.log(y);

//---------------------------------------------------------
//2.null
//---------------------------------------------------------

let profilePicture = null;
console.log(profilePicture);
console.log(typeof profilePicture); // JS is funny language
//-------------------------------------------------------
//3. Key Differecens ( Summary Table)
//-------------------------------------------------------
/**___________________________________________________________________________
 * |   Feature        |      undefined           |          null             |
 * |__________________|__________________________|___________________________|
 * |  Meaning         |    Not assigned yet      |    Intentionally  empty   |
 * |  Who set it?     |    JS Automatically      |  Developer manually       |
 * |  Type            |    undefined             |  object(historical bug JS)|
 * |  == comparison   | null==undefined -->true  |                           |  
 * |  === comparison  | null === undefined ---> false                        | 
 * |                  |                          |                           |
 * |__________________|__________________________|___________________________|   
 * 
*/