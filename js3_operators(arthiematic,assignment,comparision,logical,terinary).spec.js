//operators
// =========================
// 1️⃣ Arithmetic Operators
// =========================
let a = 10, b = 3;

console.log(a + b);   // Addition → 13
console.log(a - b);   // Subtraction → 7
console.log(a * b);   // Multiplication → 30
console.log(a / b);   // Division → 3.333...
console.log(a % b);   // Modulus → 1
console.log(a ** b);  // Exponentiation → 1000
a++;                  // Increment → a = 11
b--;                  // Decrement → b = 2


// =========================
// 2️⃣ Assignment Operators
// =========================
let x = 5;
x += 3;   // x = x + 3 → 8
x -= 2;   // x = x - 2 → 6
x *= 4;   // x = x * 4 → 24
x /= 3;   // x = x / 3 → 8
x %= 5;   // x = x % 5 → 3
x **= 2;  // x = x ** 2 → 9


// =========================
// 3️⃣ Comparison Operators
// =========================
console.log(5 == '5');   // true  (loose equality)
console.log(5 === '5');  // false (strict equality)
console.log(5 != '5');   // false
console.log(5 !== '5');  // true
console.log(5 > 3);      // true
console.log(5 < 3);      // false
console.log(5 >= 5);     // true
console.log(3 <= 5);     // true


// =========================
// 4️⃣ Logical Operators
// =========================
let p = true, q = false;

console.log(p && q);   // false  (AND)
console.log(p || q);   // true   (OR)
console.log(!p);       // false  (NOT)


// =========================
// 5️⃣ Bitwise Operators
// =========================
console.log(5 & 1);   // AND  → 1
console.log(5 | 1);   // OR   → 5
console.log(5 ^ 1);   // XOR  → 4
console.log(~5);      // NOT  → -6
console.log(5 << 1);  // Left shift → 10
console.log(5 >> 1);  // Right shift → 2
console.log(5 >>> 1); // Zero-fill right shift → 2


// =========================
// 6️⃣ String Operators
// =========================
let str1 = "Hello";
let str2 = "World";
console.log(str1 + " " + str2); // "Hello World"


// =========================
// 7️⃣ Ternary Operator
// =========================
let age = 20;
let status = (age >= 18) ? "Adult" : "Minor";
console.log(status); // "Adult"


// =========================
// 8️⃣ Type Operators
// =========================
console.log(typeof "Hello"); // "string"
console.log(typeof 42);      // "number"
console.log(typeof true);    // "boolean"

let arr = [1, 2, 3];
console.log(arr instanceof Array); // true


// =========================
// 9️⃣ Nullish Coalescing & Optional Chaining
// =========================
let user = null;
console.log(user ?? "Guest");  // "Guest"  (if null or undefined)

let person = { name: "Alex" };
console.log(person?.name);     // "Alex"
console.log(person?.age);      // undefined (no error)
