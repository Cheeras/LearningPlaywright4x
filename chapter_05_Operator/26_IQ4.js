let responseTime =850; //ms
let sla = 1000; // SLA - Service level aggrement
let slaStatus = responseTime <= sla ? "Within SLA" : "SLA Breached";
//Template literal of writing console.log

console.log(`Response: ${responseTime} ms - ${slaStatus}`);
//Template literal syntax
console.log(`What is the SLA time ? ${sla}`);
//sir Why we need template literal when we featch data directly
//we use template literal so that we can replace the variable value in String concatenation time

