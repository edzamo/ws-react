//using import and export with classes

//importing the exported function, variable, and class from review-javascript/09-export-class.js
import {greet,age,Person} from './09-export-class.js'

//importing the default exported function and class from review-javascript/09-export-class.js
import sayHello, {Animal} from './09-export-class.js'

greet("John")
console.log(age)

const person1=new Person("Alice",25)
person1.greet()

sayHello()

const animal1=new Animal("Dog")
animal1.speak()

