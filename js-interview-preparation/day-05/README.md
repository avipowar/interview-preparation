# JavaScript – Scope Chain and Lexical Environment

## 1. What is Scope?

Scope means where we can access a particular variable or function in our code.

In simple words, scope decides where a variable or function is available.

Example:

```javascript
function a() {
  var x = 10;
  console.log(x);
}

a();

console.log(x); // ReferenceError
```

Here:

- We can access `x` inside function `a()`.
- We cannot access `x` outside function `a()`.

This is because `x` is inside the local scope of function `a()`.

## 2. What is a Lexical Environment?

Whenever an Execution Context is created, a Lexical Environment is also created.

A Lexical Environment contains:

1. Local memory (where variables and functions are stored).
2. A reference to its outer (parent) Lexical Environment.

**Lexical Environment = Local Memory + Reference to Parent Lexical Environment.**

## 3. What does Lexical Mean?

Lexical means where something is written in the code.

JavaScript decides the scope of a variable based on where the function is written, not where the function is called.

Example:

```javascript
function a() {
  var b = 10;

  function c() {
    console.log(b);
  }

  c();
}

a();
```

Here:

- Function `c()` is written inside function `a()`.
- So, `c()` is lexically inside `a()`.
- Function `c()` can access variable `b` from its parent function's local memory.

Output:

```javascript
10;
```

## 4. What is a Scope Chain?

When JavaScript tries to access a variable, it first searches in the current Lexical Environment.

If the variable is not found, JavaScript searches in the outer Lexical Environment.

It continues searching until it finds the variable or reaches the global environment.

This chain of Lexical Environments is called the **Scope Chain**.

Example:

```javascript
var a = 10;

function b() {
  var x = 20;

  function c() {
    var y = 30;

    console.log(a);
    console.log(x);
    console.log(y);
  }

  c();
}

b();
```

Output:

```javascript
10;
20;
30;
```

Function `c()` can access:

- `y` from its own local memory.
- `x` from its parent function `b()`'s local memory.
- `a` from the global scope.

## 5. How Does the Scope Chain Work?

Suppose JavaScript is executing function `c()`.

It searches in this order:

1. First, it checks the local memory of `c()`.
2. If not found, it checks the parent Lexical Environment of `b()`.
3. If not found, it checks the Global Lexical Environment.
4. If still not found, it throws a `ReferenceError`.

## 6. Important Points to Remember

1. Scope decides where a variable or function can be accessed.
2. Every Execution Context has a Lexical Environment.
3. A Lexical Environment contains local memory and a reference to its outer Lexical Environment.
4. Lexical scope depends on where the code is written.
5. A function can access variables from its parent Lexical Environment.
6. The chain of outer Lexical Environments is called the Scope Chain.

## Quick Revision

| Term                | Meaning                                               |
| ------------------- | ----------------------------------------------------- |
| Scope               | Where a variable can be accessed                      |
| Lexical             | Where code is written                                 |
| Lexical Environment | Local memory + reference to outer Lexical Environment |
| Scope Chain         | Chain of Lexical Environments used to find variables  |
