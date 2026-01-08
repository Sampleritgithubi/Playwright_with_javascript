//string methods
// A string is a sequence of characters (text).
/*
let s="welcome"

console.log(s)

//A string is a sequence of characters (text).
//using charAt()

let name = "pab";
let message = 'Hello World';
let info = `This is using backticks`;  // template string

*/
/*

//Sting methods
let str = "JavaScript";

console.log(str.length)          // 10
console.log(str.toUpperCase())   // "JAVASCRIPT"
console.log(str.toLowerCase())  // "javascript"
console.log(str.charAt(2))    // "v"
console.log(str.indexOf("Script"))  // 4
console.log(str.includes("Java"))   // true
console.log(str.substring(0, 4))  // "Java"

console.log(str.charAt(1))
console.log(str.includes("Script"))

*/
//Strings methods

let s="abcd"

//charAt() - it will show charater at that index 
console.log(s.charAt(3))

//concat()---it will add

console.log(s.concat("1234"));


//3 string concat

console.log(s.concat("1234").concat("ABCD"))


//replace

console.log(s.replace("abcd","efgh"))

//substring --print from this index to this

console.log(s.substring(0,2))


//lower case and upper case
console.log(s.toUpperCase())

console.log(s.toLocaleLowerCase())




//split the string

let text = "Hello how are you";
let result = text.split(" ");

console.log(result);

//split by comma
let data = "apple,banana,orange";
let arr = data.split(",");

console.log(arr);


//trim() . -trim spaces



let m="   this is my name   "
console.log(m)

console.log(m.trim())


