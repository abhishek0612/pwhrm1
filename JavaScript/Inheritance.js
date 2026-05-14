require("./class1")

class Pet extends Student
{
    get location(){

        return "BlueCross"
    }
constructor (firstName,lastName)
{
super(firstName,lastName)

}

}

let pet = new Pet("sam",'henry');
pet.fullName()