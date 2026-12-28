# JavaScript – Closures

## 1. What is a Closure?

A closure is a function along with its lexical environment.

When a function is created inside another function, the inner function keeps a reference to its outer lexical environment.

Even after the outer function finishes running, the inner function can still access the variables of its outer function.

## 2. Example of Closure

```javascript
function x() {
  var a = 7;

  function y() {
    console.log(a);
  }

  var a = 100;

  return y;
}

var z = x();

console.log(z);

z();
```

### Output

```javascript
ƒ y() {
    console.log(a);
}

100
```

## 3. How Does It Work?

1. We call the `x()` function.
2. Variable `a` gets the value `7`.
3. Function `y` is created inside function `x`.
4. Variable `a` is changed from `7` to `100`.
5. Function `x` returns function `y`.
6. Function `x` finishes running.
7. Variable `z` stores the returned function `y`.
8. `console.log(z)` prints the function.
9. `z()` calls function `y`.
10. Function `y` accesses variable `a` from its outer lexical environment.
11. It prints `100`.

## 4. Important Concept

A closure keeps access to the variable, not just its old value.

In our example:

```javascript
var a = 7;

function y() {
  console.log(a);
}

a = 100;
```

Function `y` prints `100` because it accesses the current value of `a`.

## 5. Important Points to Remember

- A closure is a function along with its lexical environment.
- An inner function can access variables from its outer function.
- A closure keeps access to outer variables even after the outer function finishes.
- A closure keeps access to variables, not just copies of their values.
- We can return an inner function from an outer function.

## 6. Interview Answer

A closure is a function along with its lexical environment.

When we create a function inside another function, the inner function keeps a reference to its outer lexical environment.

Even after the outer function finishes running, the inner function can still access the variables of its outer function.

This is called a closure.

## Quick Revision

| Term           | Meaning                                     |
| -------------- | ------------------------------------------- |
| Closure        | Function along with its lexical environment |
| Outer function | Function that contains another function     |
| Inner function | Function created inside another function    |
| `return y`     | Returns the inner function                  |
| `z = x()`      | Stores the returned function                |
| `z()`          | Calls the returned function                 |
