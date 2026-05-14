//Class name and object should not be same
class Student 
{

    age = 25

    get location(){
        return "canada"
    }

    constructor(firstName,lastName)
    {
this.firstName=firstName;
this.lastName=lastName
    }

    fullName(){

console.log(this.firstName+this.lastName);
    }
}

let student = new Student()
console.log(student.age);
console.log(student.location);
