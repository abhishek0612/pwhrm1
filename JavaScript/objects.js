//object is collection of properties
//Object holds multiple properties

let person = {
    firstName : 'Abhishek',
    lastName  : 'Dubey',
    age       : '30',
    college   : 'SIST',
    emailId   : 'abhidubey123@yopmail.com',
    fullName : function(){
     console.log(this.firstName+this.lastName);
    }
}

console.log(person.emailId);
console.log(person.college);
console.log(person.fullName());

//Another way to print
console.log(person['age']);

//Update the values/properties
person.firstName = 'Abhi Dubey';
console.log(person.firstName);

//Add property into object
person.gender = 'Male';
console.log(person);

//delete any property from the object
delete person.age;
console.log(person);

//Check property present in object or not,it retunrs true/false
console.log('college' in person);

//Iterate using for loop
//print all the values from the javascricpt object 
for(let key in person){

  console.log(person[key]);
}