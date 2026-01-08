//A method is simply a function written inside an object.
////demo 2

let movie={

    //propertiex
    hero:"srk",
    heroine:"kajal",
    movie:"ddlj",
    year:"1995",



verdict: function()
{
    //if it makes more than 100 cr super hit
    return((this.year-1895));
}
};

//accessing property
console.log(movie.hero)

//accessing method
console.log(movie.verdict() +"movies is blockbuster")

/*
//adding new property
movie.collection="100cr";

console.log(movie.collection)


//for loop to print everthing
for (x in movie)
{
    console.log(x);  //prints only value
    console.log(movie[x]);   //print value and name
}
console.log(x+""+movie[x]);


//now delete a property

delete movie["collection"];

console.log(movie["collection"])

//update

movie.year="1996"
console.log(movie.year)

//creating function inside method which is called method


*/
