//javascript objects properties and methods
//objects
//An object is a collection of related data and functions.

//A property is a variable inside an object (a key–value pair).

/* 
let person = {
    name: "John",
    age: 25,
    city: "New York"
 greet: function() {
        console.log("Hello, I am " + this.name);
    }
};
Here:

name, age, city → properties

"John", 25, "New York" → property values
A method is a function inside an object.
greet is a method.
*/

//example-2
/* 
car is an  object

car.name=fiat,car.model=500 -> properties 

car.start() . , car.drive() . -> method
*/


//demo-1
let person =    //g=here person is object
{
    firstname:"arvind",   //these all are properties
    lastname:"reddy",
    age:28,
    weight:80




}

//ways to accessing objects from properties
console.log(person["firstname"])

//or

console.log(person.weight)


//adding new value to property
person["height"]=5.8;
person.height=5.8

//print the value
console.log(person.height)


//update existing value
person["weight"]=90;
person.weight=90

//print the weight
console.log(person.weight)


//delete a property
delete person["age"]


console.log(person.age)   //o/p- undefined


//print everthing in loop
//read all the properties in loop
//special loop

for (let x in person)
{
    console.log(x);  //print only property name
    console.log(person[x]);   //print only value of the properties
    console.log(x+"="+person[x]);  //will print both property and value
}
