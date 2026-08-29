//arrow fuction
const add=(a,b)=>a+b
console.log(add(2,3))

const square=(x)=>x*x
console.log(square(4))

const greet=()=>console.log("Hello!")
greet()

const numbers=[1,2,3,4,5]
const doubled=numbers.map((num)=>num*2)
console.log(doubled)

const person={
    name:"John",
    age:30,
}
const sayName= ()=>{
    console.log(`My name is ${person.name} and I am ${person.age} years old.`)
}
sayName();

