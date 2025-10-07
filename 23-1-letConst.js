
/**
 * const ==> by using this we can't change the value. And we can't redeclear the variable. it's a scope / local variable
 * let ==> by using this we can change the value. And we can't redeclear the variable. it's a scope / local variable
 * var ==> by using this we can change the value. And we can redeclear the variable. it's a global variable
 * */

const hubby = "Elias Kanchon"; // can't change the value
// hubby = "Omar Sunny";
// console.log(hubby);

const numbers = [12, 45]; // we cant change whole array
const nayok = {
    name: 'Sakib Khan',
    phone: 4578
};// we cant change whole object
numbers[1] = 88;
numbers.push(12);
// numbers = ['Sunny', 'Salman'];
// console.log(numbers);

let patientName = "Rahim Chaca";
patientName = "Fatema Khala";
console.log(patientName);

let sum = 0;

for (let i = 0; i < 10; i++){
    sum = sum + 1;
}

console.log(i);
