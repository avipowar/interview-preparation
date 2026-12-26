// temporal dead zone
// not redeclaration inside b
// const is more strict that let because we cannot assign the value after the declaration

// console.log(x);
// console.log(a);
let a = 10;
// let a = 100;
var b = 100;
var b = "200";

console.log(b);

//  const

const c = 100;
a = 20;
console.log(a);
c = 10;
