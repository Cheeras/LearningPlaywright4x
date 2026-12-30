//multiple conditions
let statusCode = 404;
let category = statusCode < 300 ? "Success":
                statusCode < 400 ? "Redirect":
                statusCode < 500 ? "client error":"server error";
//Template literal syntax
//`${} ${}`
console.log(`Status ${statusCode}: ${category}`)