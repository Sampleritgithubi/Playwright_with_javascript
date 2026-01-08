//Example 1 — Simple function

function myname(){

    console.log("hello hiii")
}

myname();




//Example 2 — Function with parameters
function greet(name){

    console.log("hello " + name)

}

greet("prashanth");



//Example 3 — Function with return value
function add(a,b){

    return (a+b)
}

let result=add(10,20);
console.log(result)


//Example 4 — Arrow function (newer syntax)
const multiply = (a, b) => {
    return a * b;
};

console.log(multiply(4, 5)); // 20




//Example 5 — Function used in HTML (like your calculator)
<button onclick="addNumbers()">Add</button>

<script>
function addNumbers() {
    let a = 10;
    let b = 20;
    alert(a + b);
}
</script>
