//date consdturctor in javascript
//The Date() constructor is used to create a date object.


//demo-1

let d=new Date()
console.log(d)  //date will be peinted

//to bget oout in readable format format
console.log(d.toLocaleString())



//get year,month ,day,time separately
console.log(d.getMinutes())
console.log(d.getSeconds())
console.log(d.getDay())
console.log(d.getDate())
console.log(d.getFullYear())


//get verything in one 
console.log(d.getDate()+" "+d.getDay()+" "+d.getFullYear())
