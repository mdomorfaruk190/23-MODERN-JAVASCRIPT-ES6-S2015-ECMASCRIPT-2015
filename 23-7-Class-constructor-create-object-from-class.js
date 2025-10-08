/**
 * class keyword is used to make Class.
 * with constructor we can add property value and property
 * new keyword is used to call a class to create object
 */
class Student {
    constructor(sId, sName) {
        this.id = sId;
        this.name = sName;
        this.school = 'Kolimunnesa School';
    }
}

const student1 = new Student(12, 'Shuvo');
const student2 = new Student(22, 'mahiya');

// accessing property on class obj. As same like normal obj
const student1Name = student1.name;
const student2Name = student1["name"];

// update or add new property
student1.id = 45;
student2["cinema"] = 'Hello World';


console.log(student1, student2)
