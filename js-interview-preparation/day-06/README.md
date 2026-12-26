# JavaScript – Hoisting, TDZ, let, const and Errors

## 1. What is Hoisting?

Hoisting means JavaScript prepares variables and functions before running the code.

Example:

```javascript
console.log(a);
console.log(b);

var a = 10;
let b = 100;
```

Output:

```javascript
undefined
ReferenceError: Cannot access 'b' before initialization
```

Why?

- `var a` is created and gets the value `undefined`.
- `let b` is also created, but it does not get a value yet.
- So, we can access `a` before its line, but we cannot access `b`.

**Remember:** Both `var` and `let` are hoisted, but they work differently.

## 2. What is the Temporal Dead Zone (TDZ)?

TDZ is the time between entering a variable's scope and its initialization.

During this time, we cannot access that variable.

Example:

```javascript
console.log(b); // ReferenceError

let b = 100;

console.log(b); // 100
```

Why?

- JavaScript creates the binding for `b` before running the code.
- But `b` is not initialized yet.
- From the start of its scope until `let b = 100` runs, `b` is in the TDZ.
- After initialization, we can access it.

**Remember:** The variable is created, but it is not ready to use.

## 3. Difference Between var, let and const

### var

```javascript
var a = 10;

var a = 20; // Allowed

a = 30; // Allowed

console.log(a); // 30
```

- We can declare `var` again with the same name in the same scope.
- We can change its value.
- It gets `undefined` during the creation phase.

### let

```javascript
let b = 10;

b = 20; // Allowed

console.log(b); // 20
```

- We cannot declare `let` again with the same name in the same scope.
- We can change its value.
- It is hoisted, but it stays uninitialized until its line runs.

### const

```javascript
const c = 10;

c = 20; // TypeError
```

- We cannot declare `const` again with the same name in the same scope.
- We cannot give it a new value.
- We must give it a value when we declare it.

Example:

```javascript
const x = 100; // Correct

const y; // SyntaxError
```

## 4. Redeclaration vs Reassignment

**Redeclaration:** Creating a variable again with the same name in the same scope.

```javascript
let a = 10;
let a = 20; // SyntaxError
```

**Reassignment:** Changing the value of an existing variable.

```javascript
let b = 10;

b = 20; // Allowed
```

### Quick Difference

| Feature                          | var | let | const |
| -------------------------------- | --- | --- | ----- |
| Hoisted                          | Yes | Yes | Yes   |
| Gets `undefined` during creation | Yes | No  | No    |
| Redeclaration in same scope      | Yes | No  | No    |
| Reassignment                     | Yes | Yes | No    |
| Must give value at declaration   | No  | No  | Yes   |
| TDZ                              | No  | Yes | Yes   |

## 5. Types of JavaScript Errors

### 1. ReferenceError

A ReferenceError happens when we try to use a variable that does not exist or is not ready yet.

Example 1:

```javascript
console.log(a);
```

Output:

```javascript
ReferenceError: a is not defined
```

Example 2:

```javascript
console.log(b);

let b = 10;
```

Output:

```javascript
ReferenceError: Cannot access 'b' before initialization
```

### 2. TypeError

A TypeError happens when we try to do something that is not allowed.

Example:

```javascript
const a = 10;

a = 20;
```

Output:

```javascript
TypeError: Assignment to constant variable.
```

We cannot change the value of a `const` variable.

### 3. SyntaxError

A SyntaxError happens when we write code in a way that JavaScript does not allow.

Example:

```javascript
let a = 10;

let a = 20;
```

Output:

```javascript
SyntaxError: Identifier 'a' has already been declared
```

We cannot declare two `let` variables with the same name in the same scope.

Another example:

```javascript
const b;
```

Output:

```javascript
SyntaxError: Missing initializer in const declaration
```

We must give a value when declaring a `const` variable.

## 6. Important Points to Remember

1. `var`, `let` and `const` are all hoisted.
2. `var` gets `undefined` during the creation phase.
3. `let` and `const` stay uninitialized until their line runs.
4. The time before initialization is called TDZ.
5. We can redeclare `var` in the same scope.
6. We cannot redeclare `let` and `const` in the same scope.
7. We can change the value of `var` and `let`.
8. We cannot reassign `const`.
9. ReferenceError happens when we use a variable that is not declared or not ready.
10. TypeError happens when we try to do something that is not allowed.
11. SyntaxError happens when we write code that breaks JavaScript rules.

## Quick Revision

| Concept        | Simple Meaning                                    |
| -------------- | ------------------------------------------------- |
| Hoisting       | JavaScript prepares variables before running code |
| TDZ            | Time before `let` or `const` is ready             |
| Redeclaration  | Declaring the same variable again                 |
| Reassignment   | Changing the value of a variable                  |
| ReferenceError | Using a variable that cannot be accessed          |
| TypeError      | Doing something that is not allowed               |
| SyntaxError    | Writing code in the wrong way                     |
