// using export and import with classes
// export function
export function greet(name){
    console.log(`Hello, ${name}!`)
}

// export variable
export const age=30;

// export class
export class Person{
    constructor(name,age){
        this.name=name;
        this.age=age;
    }
    greet(){
        console.log(`My name is ${this.name} and I am ${this.age} years old.`)
    }
}

// export default function
export default function sayHello(){
    console.log("Hello!")
}
// export default class
export default class Animal{
    constructor(name){
        this.name=name;
    }
    speak(){
        console.log(`${this.name} makes a sound.`)
    }
}
