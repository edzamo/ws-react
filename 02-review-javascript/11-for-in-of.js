//using for...in and for...of loops
const person={
    name:"John",
    age:30,
    city:"New York"
}

// for...in loop
for(let key in person){
    console.log(`${key}: ${person[key]}`)
}

// for...of loop
const colors=["red","green","blue"]
for(let color of colors){
    console.log(color)
}

const fruitsObject={
    fruit1:"apple",
    fruit2:"banana",
    fruit3:"orange"
}

for(let key in fruitsObject){
    console.log(`${key}: ${fruitsObject[key]}`)
}

