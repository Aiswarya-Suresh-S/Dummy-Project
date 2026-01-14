//Hof
//HIGHER order function
/*let sum=(a,b)=>a+b
let HO_Function=(test)=>
{
    console.log(test(2,3));
}
HO_Function(sum)*/


    //Hof
//HIGHER order function
let sum=(a,b)=>a+b
function abc()
{
    return "abc working"
}
let xyz=(test)=>
{
    console.log(test());
}
xyz(abc)