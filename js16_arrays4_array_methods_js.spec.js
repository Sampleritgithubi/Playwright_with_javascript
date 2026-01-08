//Arrays method in javascript
//fruits 
/*
let fruits=["banana","apple","orange","mango"]

//print everything
console.log(fruits)


//use tostring()
console.log(fruits.toString());  ///comma will be added b/w them


//use of join() .  
console.log(fruits.join("-"))  //add ever we addd in b/w then it will be added


//pop() - it will remove last element from array
console.log(fruits.pop()) 

console.log(fruits)

//push()  ---it will be added into the element into the array

fruits.push("kwiw","jackfruit")

//print everthing
console.log(fruits)


fruits.pop()

console.log(fruits)


fruits.push("watermelon")

console.log(fruits)

//it will remove the first element shift()
console.log(fruits.shift())

console.log(fruits)
*/
//It will add new element to array unshift()

let books=["hindi","kannada","english","maths"]

//using unshift adding element

console.log(books.unshift("urdu"))

console.log(books)

//delete the 1st element from array

delete books[0];
console.log(books);

//adding 2 arrays concate()
let arr1=["x","y","z"]
let arr2=[1,2,3]

console.log(arr1.concat(arr2))


//slice() . -> 
let days=["monday","tuesday","wednesday","thursday","friday"]

//console.log(days.slice(3)) . //it will delete that element

//sort() . -> it will sort element from array ---alphabet ordering 

console.log(days.sort())


//sorting numbers sort()

let rank=[100,200,349,987,321,124]

console.log(rank.sort()) //increase the number


//reverse () . --> it will revrse the string
let names=["day","month","year"]

console.log(names.reverse())


console.log(names.shift())

console.log(names)

console.log(names.unshift("year1"))

console.log(names)

names.push("leap year")

console.log(names)

names.pop()

console.log(names)






