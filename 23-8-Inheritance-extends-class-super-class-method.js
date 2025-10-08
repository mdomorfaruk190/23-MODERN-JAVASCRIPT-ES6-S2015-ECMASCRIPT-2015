/**
 * try to give class name uppercase
 */

class Parent{
    constructor() {
        this.fatherName = "Schwerznegger";
    }
}

//extends keyword is used to extend any parent class
class Child extends Parent{
    constructor(name) {

       // super() method is used to call the parent class constructor
        super(name);
         this.name = name;
    }

    /**
     * define function under class at the out of constructor and bottom of constructor
     * we can access self property and parent property by using this. keyword
     * everything is same to normal function
     * @returns {string}
     */
    getFullName() {
        return this.name + " " + this.fatherName;
    }
}

const baby = new Child('Arnold');
const baby2 = new Child('Tom');
console.log(baby.getFullName());
console.log(baby2);
