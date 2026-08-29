// using primitives vs references
//primitives
//explain about how primitives are copied by value and references are copied by reference

/**
 * Primitive vs Reference
A variable can hold one of two value types: primitive values or reference values.

Primitive values are data that are stored on the stack.

Primitive value is stored directly in the location that the variable accesses.

Reference values are objects that are stored in the heap.

Reference value stored in the variable location is a pointer to a location in memory where the object is stored.

Primitive types include Undefined, Null, Boolean, Number, or String.

 */

// ==========================================
// 1. Primitive values — stored on the STACK
//    Copied by VALUE (independent copies)
// ==========================================

// --- Number ---
let a = 10;
let b = a;   // b gets its OWN copy of 10
b = 20;
console.log('Number:', a); // 10  ← a is NOT affected
console.log('Number:', b); // 20

// --- String ---
let greeting = 'Hello';
let copy = greeting;  // copy gets its own "Hello"
copy = 'World';
console.log('String:', greeting); // "Hello"  ← original unchanged
console.log('String:', copy);     // "World"

// --- Boolean ---
let isActive = true;
let isChecked = isActive;  // independent copy
isChecked = false;
console.log('Boolean:', isActive);  // true  ← not affected
console.log('Boolean:', isChecked); // false

// --- Undefined ---
let x;
let y = x;  // y gets its own undefined
y = 42;
console.log('Undefined:', x); // undefined  ← still undefined
console.log('Undefined:', y); // 42

// --- Null ---
let empty = null;
let anotherEmpty = empty;  // independent copy of null
anotherEmpty = 'not null anymore';
console.log('Null:', empty);        // null  ← unchanged
console.log('Null:', anotherEmpty); // 'not null anymore'


// ==========================================
// 2. Reference values — stored on the HEAP
//    Copied by REFERENCE (shared pointer)
// ==========================================

// --- Object reference ---
const obj1 = { name: 'John', age: 30 };
const obj2 = obj1;   // obj2 points to the SAME object in memory
obj2.age = 40;
console.log('Object ref obj1.age:', obj1.age); // 40  ← CHANGED because both point to the same object
console.log('Object ref obj2.age:', obj2.age); // 40

// --- Array reference ---
const colors = ['red', 'green', 'blue'];
const palette = colors;  // palette points to the SAME array
palette.push('yellow');
console.log('Array ref colors:', colors);   // ['red', 'green', 'blue', 'yellow']  ← also changed!
console.log('Array ref palette:', palette); // ['red', 'green', 'blue', 'yellow']


// ==========================================
// 3. How to create INDEPENDENT copies
//    (break the reference)
// ==========================================

// --- Spread operator (shallow copy) ---
const original = { name: 'Alice', age: 25 };
const clone = { ...original };  // new object, same values
clone.age = 30;
console.log('Spread obj original.age:', original.age); // 25  ← NOT affected
console.log('Spread obj clone.age:', clone.age);       // 30

// --- Spread with arrays ---
const nums = [1, 2, 3];
const numsCopy = [...nums];  // new array
numsCopy.push(4);
console.log('Spread arr nums:', nums);       // [1, 2, 3]  ← NOT affected
console.log('Spread arr numsCopy:', numsCopy); // [1, 2, 3, 4]

// --- structuredClone (deep copy — nested objects too) ---
const user = { name: 'Bob', address: { city: 'NYC' } };
const deepCopy = structuredClone(user);
deepCopy.address.city = 'LA';
console.log('Deep copy user.address.city:', user.address.city);     // "NYC"  ← NOT affected
console.log('Deep copy deepCopy.address.city:', deepCopy.address.city); // "LA"
