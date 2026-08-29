//using classes
class Person{
    constructor(name,age){
        this.name=name;
        this.age=age;
    }
    greet(){
        console.log(`My name is ${this.name} and I am ${this.age} years old.`)
    }
}

const person1=new Person("John",30)
person1.greet()

//inheritance
class Student extends Person{
    constructor(name,age,grade){
        super(name,age)
        this.grade=grade;
    }
    study(){
        console.log(`${this.name} is studying in grade ${this.grade}.`)
    }
}

const student1=new Student("Alice",20,"A")
student1.greet()
student1.study()

//static methods
class MathUtils{
    static add(a,b){
        return a+b;
    }
    static subtract(a,b){
        return a-b;
    }
}

console.log(MathUtils.add(5,3))
console.log(MathUtils.subtract(10,4))   

//getter and setter
class Rectangle{
    constructor(width,height){
        this.width=width;
        this.height=height;
    }
    get area(){
        return this.width*this.height;
    }
    set area(value){
        this.width=value/this.height;
    }
}

const rectangle1=new Rectangle(5,10)
console.log(rectangle1.area)
rectangle1.area=50
console.log(rectangle1.width)