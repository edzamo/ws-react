//using Array functions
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