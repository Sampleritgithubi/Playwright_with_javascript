//while loop
/*The condition is checked before the loop runs.

If the condition is true, the code block executes.

After execution, the condition is rechecked.

If false, the loop stops.*/

//demo- while loop numbers
/*
let i=1;
while(i<=5)

    {
        console.log(i);
        i++;  //or i=i+1
//code

}


//demo=2 . tables
let a=5;

while (a<=50)
{
    console.log(a)
    a=a+5;
}

//demo-2

let cont=10;

while(cont>=1)
{
    console.log(cont)
    cont--;
}

//inccrese the number
let w=0;
while(w<=10)
{
    console.log(w)
    w=w+1;
}

// . */

//Do while loop demos

/* The do-while loop executes at least once, even if the condition is false.

It checks the condition after each iteration */
/*

let i=1;

do{
    console.log(i)
    i++;

}
while(i<=10);


//print in deceneding order

let j=10;

do
{
    console.log(j)
    j--;

}
while(j>=1)


//increse the number
k=2;

do{
    console.log(k)
    k=k+2;
}
while(k<=10)

*/

//for loop

/* syntax

for(intialization,condition,increment/decrememnt)
flows
first initialization -> condition ->statement/code -> increment/decrement -> condition check -> statemnt/code -> ----process continues until loops are completed later it will exit

*/

/*
for (let i = 1; i <= 5; i++) {
    console.log("Number: " + i);
  }


//print no even

for (let j=2;j<=10;j=j+2){

    console.log("even :" + j)

}

//no in increment order
for (let k=0;k<=10;k++){
    console.log("increcese" + k)
}

//decrement
for (l=10;l>=0;l--)
{
    console.log("decrease:" + l)
}


for (let m = 1; m <= 10; m++) {
    console.log(`5 x ${m} = ${5 * m}`);
  }

*/

  //break and continue

for (i=1;i<=10;i++)
{
    if(i==4)
        continue;  // it will print everthing except 4
    console.log(i)
}


//break
for (j=1;j<=10;j++)
{
    if(j==5)  
        break;   //it will only print till 4 
    console.log(j)

}