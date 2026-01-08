//JavaScript uses classes to create reusable “blueprints” for objects.

//class
//A class is a template for creating objects.
//Think of a class as a cookie cutter, and objects are the cookies.

//class example
/*
class Person {
    // class body
}

A class can contain:

properties (data)

methods (functions)

a constructor (special method)
*/

//A class is a logical entity which conatins varaibles,methods
//object is physical entity and an instance of class
//Method contains statements,some times methods can accept arguments
//class contains argumnt
//constructor will be called when call you create object for the class

/*Concept	Meaning
Class	Blueprint/template for objects
Constructor	Special method that initializes new objects
Object	Actual instance created from a class
Method	Function inside a class that objects can use*/



//Demo-1 Class and method in the class

//this class 
//student is the name of the class

class student
{
    //this method-1
    setdetails()
    {
        this.sid=101;
        this.sname="john";
        this.grade="a";
    }
    //method-2
    display()
    {
        console.log(this.sid,this.sname,this.grade)

    }

}

//creating a object
let stu=new student();   //object
stu.setdetails();    //call the methid
stu.display();    //calling method via object