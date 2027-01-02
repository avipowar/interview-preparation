// a();
// b();

// Function statement and function declaration
function a() {
  console.log("a called");
}

// a();

// Function Expression
var b = function () {
  console.log("b called");
};

// b();

// Anonymous Function
// function (){

// }

// Named function expression
var c = function xyz() {
  console.log("c called");
};

// c();
// xyz();

// difference between parameters and function

var d = function (param1, param2) {
  console.log(param1, param2);
};

// d(3, 4); // arguments

// first class function

var firstClassFunction = function (param) {
  console.log(param);
  return function () {};
};
function firstClass() {
  console.log("firstClass");
}
firstClassFunction(function () {});
firstClassFunction(firstClass);
