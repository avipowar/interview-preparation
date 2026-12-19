# JavaScript – Global Execution Context and Global Object

## 1. Empty JavaScript File

Even if we create an empty JavaScript file, the JavaScript engine creates a Global Execution Context when the file runs.

The Global Execution Context is the default execution context.

## 2. Global Object

When the Global Execution Context is created, the JavaScript engine also provides a Global Object.

In the browser, the global object is called `window`.

The `window` object contains many built-in properties, functions and methods.

Examples:

```js
window;
window.alert();
window.setTimeout();
window.console;
```

These are provided by the JavaScript runtime environment.

## 3. `this` Keyword

In a normal browser script, the `this` keyword at the global level points to the global object.

```js
console.log(this);
console.log(window);

this === window; // true
```

**Remember:**

In a normal browser script:

`this === window`

Note: This is different in JavaScript modules and some other execution modes.

## 4. Global Space

Any variable or function declared outside a function is in the global scope.

Example:

```js
var a = 10;

function b() {
  var x = 20;
}
```

Here:

- `a` is declared in the global scope.
- `b()` is declared in the global scope.
- `x` is a local variable inside function `b()`.

## 5. Accessing Global Variables

In a browser's normal script:

```js
var a = 10;

console.log(a);
console.log(window.a);
console.log(this.a);
```

All three statements give `10`.

But remember:

`let` and `const` variables do not become properties of the `window` object.

## 6. Local Variables

Variables declared inside a function are local to that function when declared using `var`.

Example:

```js
function b() {
  var x = 10;
}

b();

console.log(x);
```

Output:

```text
ReferenceError: x is not defined
```

Why?

Because `x` is created inside the function scope. It is not available in the global scope.

## 7. Important Points to Remember

1. When JavaScript code runs, a Global Execution Context is created.
2. In a browser, the global object is `window`.
3. The global-level `this` points to `window` in a normal browser script.
4. Variables and functions declared in global scope are accessible from the global scope.
5. Variables declared inside a function are local to that function.
6. In a normal browser script, global `var` declarations become properties of `window`.
7. Global `let` and `const` declarations do not become properties of `window`.
8. If JavaScript cannot find a declared variable, it throws a `ReferenceError`.

---

## Quick Revision

| Concept                  | Meaning                                                        |
| ------------------------ | -------------------------------------------------------------- |
| Global Execution Context | Default execution context                                      |
| Global Object            | `window` in browser                                            |
| `this`                   | Points to `window` at the top level of a normal browser script |
| Global Scope             | Variables and functions declared outside functions             |
| Local Scope              | Variables declared inside functions                            |
