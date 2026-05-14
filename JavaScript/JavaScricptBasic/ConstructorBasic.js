/*   
-Sometimes we need to create many objects of the same type.
-To create an object type we use an object constructor function.
-It is considered good practice to name constructor functions with an upper-case first letter.
*/

/* function Person(first,last,age,eye){
  this.firstName = first;
  this.lastName = last;
  this.age = age;
  this.eyecolor=eye
}

const myFather = new Person ("John",'Doe', 25,'Black');
const myBrother = new Person ("mohan","henry",30,'Brown');
const mySis = new Person ('reyo','hado',35,'rebBlack');

console.log(Person.myFather); */

class Person{

    constructor(name,last,age){
   this.name = name
   this.last = last
   this.age  =age
}
test(){
console.log(this.name)
console.log(this.last)
console.log(this.age)  
}

}

const person = new Person("abhi",'john',30);
console.log(person.test());