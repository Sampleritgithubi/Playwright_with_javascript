//Arrays in JS
//An Array is a special variable that can store multiple values in a single variable.
//student details by roll nos
//array can hold more than 1 value
//DEMO FOR A CAR
//0,1,2,3
/*
let cars=["ferrari","toyota","bmw","maruti"]

     //or
//let cars=new Array("ferrari","toyota","bmw","maruti")
console.log(cars[1])// //toyato
console.log(cars)

//Demo-2
let sunjects=["hindi","kannada","marathi","maths"]



console.log(sunjects[1])
console.log(cars)



//demo 3
let days=["monday","tuesday","wednesday","thursday"]

//print
console.log(days)
//print any one by using 

console.log(days[1])

//adding the values in array
days[1]="friday"

//Changing value
days[4]="satuday"


console.log(days)

let days=["monday","tuesday","wednesday","thursday"]
for (x in days)
{
    console.log(days[x])
}




/*
for (x in car){

    console.log(x)
   console.log(car[x])

}

 console.log(car+" "+x)
*/

/*
//creating array 
let myarray=[100,"welcome",10.43,true]

console.log(myarray)

*/

//Demo-3
let person1={
    name:"pb",
    age:30,

}

console.log(person1)


//adding new attribute and value

let person2={
    name:"sush",
    age:"28"
}

let myArrays=[person1,person2]

console.log(myArrays);

//access 1st elemt
console.log(myArrays[0])

//getting a specific attribute and value from arrrray

console.log(person1.name)


//delete a attribute
delete person1.age

console.log(person1)

//add attrubute
person1.age="29"

//updating the name
person1.name="Prashath B"

console.log(person1)


