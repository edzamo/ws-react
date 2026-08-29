// destructuring assignment
const person={
    name:"John",
    age:30,
    city:"New York"
}

const {name,age,city}=person //
console.log(name,age,city)

const numbers=[1,2,3,4,5]
const [first,second,...rest]=numbers
console.log(first,second,rest)


