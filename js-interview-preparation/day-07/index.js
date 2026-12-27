if (true) console.log("hey i am one line");
if (true) {
  console.log("hey i am one line");
  console.log("hey i am one line");
  console.log("hey i am one line");
}

// block scope
{
  var a = 10;
  //   console.log(b);
  let b = 20;
  const c = 30;
  console.log(a);
  console.log(b);
  console.log(c);
}
console.log(a);
console.log(b);
console.log(c);

// shadowing
var a = 100;
let b = 100;
const c = 100;
{
  var a = 10;
  let b = 20;
  const c = 30;
  console.log(a);
  console.log(b);
  console.log(c);
}
console.log(a);
console.log(b);
console.log(c);

function x() {
  const c = 1000;
  console.log(c);
}
x();
console.log(c);

// illegal shadowing
let y = 100;
{
  // var y = 100;
}

// lexical scope
const e = 20;
{
  const e = 100;
  {
    // access the nearest e
    const e = 200;
    console.log(e);
  }
  console.log(e);
}
console.log(e);
