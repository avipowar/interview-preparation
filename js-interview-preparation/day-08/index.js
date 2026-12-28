function x() {
  var a = 7;
  function y() {
    console.log(a);
  }
  var a = 100;
  return y;
  //   y();
}

var z = x();
console.log(z);
z();
