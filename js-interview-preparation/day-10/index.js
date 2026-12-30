// closer example
// function outer() {
//   var a = 10;
//   function inner() {
//     console.log(a);
//   }
//   return inner;
// }

// outer()();

// how closer used in data hiding

// var count = 0;

function counter() {
  var count = 0;
  return function incrementCount() {
    count++;
    console.log(count);
  };
}

var counter1 = counter();
counter1();
counter1();

var counter2 = counter();
counter2();
