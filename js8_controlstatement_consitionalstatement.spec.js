//control statment there ar4e 3 types
/*
1.conditional statment
-if
-else if
-switch case
2. looping statment
-for
-while
-do while
3.jumping tstatement
-break
-continue
 */

//demo-1 condtional statment if statment
//Conditionals are decision-making statements in JavaScript. They allow your program to execute certain code only if a specific condition is true.

let p=17;

if(p>=18){
    console.log("eligible to vote")
}
else 
{
    console.log("not eligible to vote")
}

//demo2

let temp=20;

if(temp>=30){
    console.log("it is hot")
}
else if(temp>=25)
{
    console.log("it is normal")
}
else
{
    console.log("it is cold")
}

//find even and odd numbers
let num=5;

if(num%2==0)
{
 
    console.log("no is even")
}
else{
    console.log("no is odd")
}

//check when multiple if condtion
//using logical operator
let a=10,b=20,c=50;

if(a>b && a>c)
{
    console.log("a is the largest number")
}

else if(b>c || b>a)
{
    console.log("b is the bgratest nmber")

}
else if(c>a && c>b)
{
    console.log("c is the greatest number")
}
else
{
    console.log("not conditions pass out is error")
}

//checking which day of week it is 

let day=1;

if (day=1)
{
    console.log("1st is monday")
}
else if( day=2)
{
    console.log("2nd is tuesday")
}
else if(day=3)
{
    console.log("3rd wednesday")
}
else if(day=4)
{
    console.log("4th is thursday")
}
else if(day=5)
{
    console.log("day is friday")
}
else if(day=6)
{
    console.log("6th day is staurday")
}
else if(day=7)
{
    console.log("7th day is sunday")
}
else
{
    console.log("error")
}


//-----------switch case--------
let days = "Friday";

switch (days) {
  case "Monday":
    console.log("Start of the week!");
    break;
  case "Friday":
    console.log("Weekend is near!");
    break;
  case "Saturday":
  case "Sunday":
    console.log("Weekend!");
    break;
  default:
    console.log("Midweek days.");
}

//lets write our own
//fail pass first class

//40<= fail
//41 to 60 is pass
//61 to 75 is first class
let marks = 50;

switch (true) {
  case (marks < 40):
    console.log("Fail ❌");
    break;

  case (marks >= 40 && marks <= 60):
    console.log("Pass 👍");
    break;

  case (marks >= 61 && marks <= 75):
    console.log("First Class 🎯");
    break;

  case (marks > 75 && marks <= 100):
    console.log("Distinction 🌟");
    break;

  default:
    console.log("Result not exists ❗");
}

//switch case
let week = 1;

switch (week) {
  case 1:
    console.log("Sunday");
    break;

  case 2:
    console.log("Monday");
    break;

  case 3:
    console.log("Tuesday");
    break;

  case 4:
    console.log("Wednesday");
    break;

  case 5:
    console.log("Thursday");
    break;

  case 6:
    console.log("Friday");
    break;

  case 7:
    console.log("Saturday");
    break;

  default:
    console.log("Invalid day number");
}
