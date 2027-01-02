# JavaScript Functions – Interview Notes

## 1. Function Declaration (Function Statement)

A function declaration is a way to create a function using the `function` keyword and a function name.

```javascript
function greet() {
  console.log("Hello");
}

greet();
```

**Important:**

- Function declaration has a name.
- JavaScript hoists the complete function.
- We can call it before its declaration.

Example:

```javascript
greet();

function greet() {
  console.log("Hello");
}
```

Output:

```text
Hello
```

## 2. Function Expression

When we assign a function to a variable, it is called a function expression.

```javascript
var greet = function () {
  console.log("Hello");
};

greet();
```

**Important:**

- We are treating a function as a value.
- With `var`, the variable is initialized with `undefined` during the creation phase.
- The function is assigned when execution reaches that line.
- We cannot call the function before its assignment.

Example:

```javascript
greet();

var greet = function () {
  console.log("Hello");
};
```

Output:

```text
TypeError
```

Why? Because `greet` is `undefined` when we try to call it.

## 3. Difference Between Function Declaration and Function Expression

| Function Declaration         | Function Expression                 |
| ---------------------------- | ----------------------------------- |
| Function has a name          | Can be named or anonymous           |
| Complete function is hoisted | Depends on the variable declaration |
| Can call before declaration  | Cannot call before assignment       |

## 4. Anonymous Function

A function without a name is called an anonymous function.

```javascript
var greet = function () {
  console.log("Hello");
};
```

We can also pass an anonymous function directly as a callback.

```javascript
setTimeout(function () {
  console.log("Hello");
}, 1000);
```

**Important:** An ordinary function declaration requires a name.

## 5. Named Function Expression

When we give a name to a function expression, it is called a named function expression.

```javascript
var c = function xyz() {
  console.log("c called");
  console.log(xyz);
};

c();
```

**Important:**

- We can call the function using `c()`.
- We cannot call `xyz()` from outside.
- The name `xyz` is available inside the function itself.

## 6. Parameters and Arguments

Example:

```javascript
function add(param1, param2) {
  console.log(param1 + param2);
}

add(3, 4);
```

**Parameters:** Variables written in the function definition to receive values.

Here, `param1` and `param2` are parameters.

**Arguments:** Actual values passed when calling the function.

Here, `3` and `4` are arguments.

| Parameters                     | Arguments                   |
| ------------------------------ | --------------------------- |
| Written in function definition | Passed during function call |
| Receive values                 | Provide values              |

## 7. First-Class Functions

JavaScript treats functions as values.

This means we can:

1. Store functions in variables.
2. Pass functions as arguments to other functions.
3. Return functions from other functions.

### A. Store function in a variable

```javascript
var greet = function () {
  console.log("Hello");
};
```

### B. Pass function as an argument

```javascript
function process(callback) {
  callback();
}

function greet() {
  console.log("Hello");
}

process(greet);
```

Here, `greet` is passed as an argument and received by the `callback` parameter.

### C. Return a function

```javascript
function outer() {
  return function () {
    console.log("Hello");
  };
}

var result = outer();
result();
```

**Interview definition:**

The ability to use functions as values, pass them as arguments and return them from other functions is called First-Class Functions.

First-Class Functions and First-Class Citizens refer to the same idea.

## 8. What is Binding?

A binding is the connection between a variable name and its value in a JavaScript environment.

Example:

```javascript
let age = 25;
```

- `age` = Variable name.
- `25` = Value.
- Connection between them = Binding.

When we write:

```javascript
age = 30;
```

The same binding now has the updated value `30`.

### Binding vs Memory Location

- Binding describes the connection between a variable name and its value.
- Memory location describes where data is stored in memory.

We use the word binding when explaining JavaScript scope and closures because closures retain access to variable bindings.

## 9. Important Connection With Closure

```javascript
function outer() {
  let a = 10;

  function inner() {
    console.log(a);
  }

  a = 20;

  return inner;
}

var result = outer();
result();
```

Output:

```text
20
```

Why?

The inner function keeps access to the binding of `a`.

It does not simply store a copy of the old value `10`.

When `a` changes to `20`, the inner function can access the updated value.

## 10. Quick Interview Revision

| Question                             | Short Answer                                                                           |
| ------------------------------------ | -------------------------------------------------------------------------------------- |
| What is a function declaration?      | A function created using a name and the function keyword.                              |
| What is a function expression?       | A function assigned to a variable or used as an expression.                            |
| What is an anonymous function?       | A function without a name.                                                             |
| What is a named function expression? | A function expression with its own name.                                               |
| What is a parameter?                 | A variable that receives a value inside a function definition.                         |
| What is an argument?                 | The actual value passed during a function call.                                        |
| What are first-class functions?      | Functions that can be stored, passed and returned like values.                         |
| What is binding?                     | The connection between a variable name and its value.                                  |
| What is hoisting?                    | JavaScript processes declarations during the creation phase before executing the code. |

## Final Interview Answer

JavaScript functions are first-class citizens. This means we can store functions in variables, pass them as arguments to other functions and return them from other functions.

We have different ways to create functions, such as function declarations and function expressions.

Function declarations are fully available during the creation phase, while function expressions assigned to `var` variables are assigned only when execution reaches that line.

Parameters receive values, and arguments are the actual values passed during a function call.
