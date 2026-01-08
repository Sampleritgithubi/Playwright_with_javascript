//numbers in javascript
//JavaScript uses only one number type (no int, float separately).
let x = 10;       // integer
let y = 10.5;     // float
let z = -5;       // negative number


console.log(typeof(x));
console.log(typeof(y));
console.log(typeof(z));


//basic numbers operations
let a = 10;
let b = 3;

a + b   // 13
a - b   // 7
a * b   // 30
a / b   // 3.33333
a % b   // 1 (modulus)
a ** 2  // 100 (power)


//numbers methods
let n = 123.456;

console.log(n.toFixed(2));   // "123.46"
console.log(n.toString());   // "123.456"
console.log(Number("123"));  // 123
console.log(parseInt("50"))  // 50
console.log(parseFloat("5.9")) // 5.9


//Converting Between Strings & Numbers

//String → Number
Number("10");      // 10
parseInt("99");    // 99
parseFloat("3.14"); // 3.14


//Number → String

(10).toString();     // "10"
String(500);         // "500"

//Demo-1
//Example Using Both

let e = 10;
let f = "20";

console.log(e + f);    // "1020" (string concatenation)
console.log(e + Number(f)); // 30 (numeric addition)


//explainign 
//pure string
s="welcome"

//number 
s1=12345;

//number as string
s2="6789"


console.log(typeof(s))
console.log(typeof(s1))
console.log(typeof(s2))

//a number can be integer or decimal

//ans in true or false
console.log(Number.isInteger(s))
console.log(Number.isInteger(s1))
console.log(Number.isInteger(s2));

//converting number to string

console.log(Number.parseInt(s2))

//number to decimal
console.log(Number.parseFloat(s2))

//convert number to string

let w = 1234;
console.log(w.toString());

//or
let v = 1234;
console.log(String(v));
