import { HashMap } from "./hashmap.js";

const test = new HashMap();
test.set('dog', 'brown');
test.set('frog', 'green');
test.set('apple', 'red');
test.set('banana', 'whatever tht fuck I say it is');
test.set('carrot', 'orange');
test.set('elephant', 'gray');
test.set('grape', 'purple');
test.set('hat', 'black')
test.set('ice cream', 'white');
test.set('jacket', 'blue');
test.set('kite', 'pink');
test.set('lion', 'golden');
test.set('peter', 'greatest');
test.set('iamhim', 'unlimited');

console.log(test.get('hey there'));
console.log('');
console.log(test.get('dog'));
console.log('');
console.log(test.length());
console.log('');
console.log(test.has('frog'));
console.log('');
console.log(test.entries());
console.log(test.keys())
console.log(test.values())
console.log('');