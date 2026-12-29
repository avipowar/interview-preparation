# JavaScript Closure with setTimeout

## 1. Why do we use callback functions?

Sometimes we want to execute a function later.

For example:

- After 3 seconds.
- When a button is clicked.
- When an API request finishes.

But how can we tell JavaScript what to execute later?

We pass a function as an argument to another function. This is called a **callback function**.

A callback is a function passed as an argument to another function.

Example:

```javascript
function greet() {
  console.log("Hello");
}

function process(callback) {
  callback();
}

process(greet);
```

Here:

- `greet` is the callback function.
- `process` receives the callback.
- `callback()` executes the function.

## 2. How does setTimeout work?

`setTimeout` takes two arguments:

1. Callback function.
2. Delay in milliseconds.

Example:

```javascript
function x() {
  var i = 1;

  setTimeout(function () {
    console.log(i);
  }, 3000);

  console.log("namaste js");
}

x();
```

Output:

```text
namaste js
1  // after approximately 3 seconds
```

### How does it work?

1. JavaScript executes `setTimeout`.
2. The browser runtime handles the timer.
3. JavaScript does not wait for the timer.
4. JavaScript executes the next line and prints `namaste js`.
5. After approximately 3 seconds, the callback becomes ready.
6. It enters the task queue.
7. When the call stack is empty, the event loop allows the callback to execute.
8. It prints `1`.

**Important:** JavaScript does not wait for the timer to finish.

The callback is not executed immediately. The runtime handles the timer, and the callback runs later.

## 3. Problem: Print 1 to 5, with a delay of 1 second each

I want this output:

```text
1  // after 1 second
2  // after 2 seconds
3  // after 3 seconds
4  // after 4 seconds
5  // after 5 seconds
```

Let's try using `var`.

```javascript
function y() {
  for (var i = 1; i <= 5; i++) {
    setTimeout(function () {
      console.log(i);
    }, i * 1000);
  }
}

y();
```

Output:

```text
6
6
6
6
6
```

### Why does it print 6 five times?

**Step 1: The loop starts.**

The loop registers five timers:

| Iteration | Timer delay | Value of i |
| --------- | ----------: | ---------: |
| 1         |    1 second |          1 |
| 2         |   2 seconds |          2 |
| 3         |   3 seconds |          3 |
| 4         |   4 seconds |          4 |
| 5         |   5 seconds |          5 |

**Step 2: The loop does not wait for timers.**

JavaScript registers all five timers quickly and continues executing.

**Step 3: The loop finishes.**

When `i` becomes 6, the condition `i <= 5` becomes false.

Now the loop stops.

**Step 4: Callbacks execute later.**

Because we used `var`, there is only one `i` binding for the whole function scope.

All five callbacks close over the same binding.

When they execute, they read the current value of `i`, which is 6.

That's why all five callbacks print 6.

## 4. Solution using let

```javascript
function z() {
  for (let i = 1; i <= 5; i++) {
    setTimeout(function () {
      console.log(i);
    }, i * 1000);
  }
}

z();
```

Output:

```text
1
2
3
4
5
```

### Why does let work?

`let` is block-scoped.

In a `for` loop, JavaScript creates a separate `i` binding for each iteration.

Each callback closes over its own `i` binding.

So:

- First callback accesses `i = 1`.
- Second callback accesses `i = 2`.
- Third callback accesses `i = 3`.
- Fourth callback accesses `i = 4`.
- Fifth callback accesses `i = 5`.

That's why we get the correct output.

## 5. What is binding?

A binding is a connection between a variable name and its value.

Example:

```javascript
let a = 10;
```

Here:

- `a` is the variable name.
- `10` is its current value.
- The binding connects `a` to its value.

When we write:

```javascript
a = 20;
```

The same binding now has the value 20.

**Important:** A closure keeps access to a variable's binding. It does not simply copy the old value.

## 6. Solution using var and a close function

What if we want to solve the problem using `var`?

We can create another function inside the loop and pass `i` as an argument.

```javascript
function v() {
  for (var i = 1; i <= 5; i++) {
    function close(i) {
      setTimeout(function () {
        console.log(i);
      }, i * 1000);
    }

    close(i);
  }
}

v();
```

Output:

```text
1
2
3
4
5
```

### Why does this work?

Every time we call `close(i)`, a new function execution is created.

Each function execution gets its own parameter binding for `i`.

For example:

- `close(1)` creates a parameter binding with value 1.
- `close(2)` creates a parameter binding with value 2.
- `close(3)` creates a parameter binding with value 3.
- `close(4)` creates a parameter binding with value 4.
- `close(5)` creates a parameter binding with value 5.

The callback inside `setTimeout` closes over the parameter binding of its own `close` function execution.

That's why every callback accesses the correct value.

## 7. Quick revision

| Approach           | Result        | Reason                                             |
| ------------------ | ------------- | -------------------------------------------------- |
| `var`              | 6, 6, 6, 6, 6 | All callbacks access the same binding              |
| `let`              | 1, 2, 3, 4, 5 | Each iteration gets its own binding                |
| `var` + `close(i)` | 1, 2, 3, 4, 5 | Each function call creates a new parameter binding |

## 8. Interview answer

A closure is a function along with its lexical environment.

When we use `setTimeout` inside a loop with `var`, all callbacks access the same variable binding. The loop finishes before the callbacks execute, so they all print 6.

We can solve this using `let` because it creates a separate binding for each loop iteration.

We can also solve it using `var` by creating another function and passing `i` as an argument. Every function call gets its own parameter binding, so each callback prints the correct value.
