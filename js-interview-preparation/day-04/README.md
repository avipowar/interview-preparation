# JavaScript – Undefined vs Not Defined

## 1. Undefined

When a variable is declared but no value is assigned, JavaScript gives it the value `undefined`.

```javascript
let a;

console.log(a); // undefined
```

JavaScript knows that the variable exists, but it has no assigned value yet.

## 2. Not Defined

When we try to access a variable that has not been declared, JavaScript throws a `ReferenceError`.

```javascript
console.log(b); // ReferenceError: b is not defined
```

JavaScript cannot find a variable named `b`.

## 3. Difference Between Undefined and Not Defined

| Undefined                 | Not Defined                               |
| ------------------------- | ----------------------------------------- |
| Variable is declared.     | Variable is not declared.                 |
| It has no assigned value. | JavaScript cannot find the variable.      |
| It is a JavaScript value. | It causes a ReferenceError when accessed. |

## 4. Is Undefined an Empty Value?

No. `undefined` is a special primitive value in JavaScript.

It is different from an empty string and `null`.

```javascript
let a;

console.log(a); // undefined
console.log(""); // empty string
console.log(null); // null
```

We can think of `undefined` as a placeholder value until a value is assigned.

## 5. JavaScript is loosely Typed language

JavaScript is a dynamically typed language.

It means we don't need to declare the data type of a variable.

The same variable can store different types of values.

```javascript
let a = 10;

a = "Hello";

a = true;
```

Here:

- First, `a` stores a number.
- Then, `a` stores a string.
- Finally, `a` stores a boolean.

## Quick Revision

- **Undefined:** Variable is declared but has no assigned value.
- **Not Defined:** Variable is not declared.
- **Undefined:** A special primitive value in JavaScript.
- **Dynamically Typed:** A variable can hold different types of values.
