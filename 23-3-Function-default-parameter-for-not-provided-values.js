function add(num1, num2 = 0){ // it's also default parameter / value.

   // if (num2 === undefined){
   //     num2 = 0;  // it's also a default parameter / value. it's old way
   // }

    // num2 = num2 || 0; // it's also default parameter / value. it's smart way

    return num1 + num2;
}

// const result = add(15, 17);
const result = add(15, );
console.log(result);
