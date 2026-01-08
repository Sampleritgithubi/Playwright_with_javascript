//objects with method
// employee is an object
let employee=
{
    //properties of employee
    empname:"arvind",
    empid:"123",
    job:"tester",
    bassal:55000,

    //function written inside the object is called 
    //write a method to increase 10% bonus on base sal
    bonus:function()
    {
        return((this.bassal*10)/100);
    }



};

//access the property
console.log(employee.empname) //print-  arvind

//access the method from object
console.log(employee.bonus())   ///5050

