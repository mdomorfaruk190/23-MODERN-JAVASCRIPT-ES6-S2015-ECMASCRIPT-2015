/**
 * we can use template literals is same to docuble or single coutos. But it has some extra power. Like: use variable  or any arithmetic
 * under ${}. And we can make multi line by using it
 *
 * back slash (\) n used to make new line on string :  "I love you \n" + "I need you";
 * @type {string}
 */
const firstName = "Justin";
const lastName = "TimberLake";
const fullName = firstName + " " + lastName + " is a good boy"; // string concatenation
const fullName2 = `${firstName} ${lastName} ${50 + 30 + 20} is a good boy`; // string concatenation. it's called template literals
// console.log(fullName2);


const multiLine = "I love you \n" +
    "I miss you \n" +
    "I need you";
// console.log(multiLine)

const multiLine2 = `I love you 
I miss you
I need you`;
console.log(multiLine2);
