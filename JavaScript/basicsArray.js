//If we use let we can't redeclare the value so we use var
let marks =  Array(6);
var marks1 = new Array(20,50,65,95,38,43);

//shortcut 
var number =[20,45,70,35,85,95];

//print number 70
console.log(number[2]);

//replace number 35 to 50
console.log("********Replace*******")
number[3]=50
console.log(number);

//length of the array 
console.log('Length of array:',number.length);

//Add/Append new value into array
number.push(84);
console.log('Add new value',number);

//Delete element from end in array use pop method
number.pop();
console.log(number);

//Add value in begning of array use unshift method
number.unshift(12);
console.log(number);

//Get index of value that 300 index value 2
var prices = [100,200,300,400,500,600,700,800];
console.log('Array index',prices.indexOf(300));

//To check 300 (value) element is present in Array or not 
console.log('check present:',prices.includes(300));

//print price between 300 to 600
console.log(prices.slice(2,6));

//Sum of array 
var a = [10,20,30,40,50];
var sum=0;

for(let p=0;p<a.length;p++){

    sum=sum+a[p];
};

console.log('sum of array',sum);

console.log("*********even nunber*********");
//print even number from array 
var scores = [12,13,17,16,15,11,14];
var evenscore=[];
for(let i=0;i<scores.length;i++){
 if(scores[i]%2==0){
 evenscore.push(scores[i]);
}
}
console.log(evenscore);

