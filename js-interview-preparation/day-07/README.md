# JavaScript: Block Scope and Shadowing

## 1. Compound Statement

A compound statement is a group of multiple statements written inside curly braces `{}`.

We use it when JavaScript expects one statement but we want to execute multiple statements together.

**Example:**

```javascript
if (true) {
  let a = 10;
  console.log(a);
}
```

Here, multiple statements are grouped inside one block.

## 2. Block Scope

Block scope means that variables declared inside a block `{}` are accessible only inside that block.

In JavaScript:

- `let` follows block scope.
- `const` follows block scope.
- `var` does not follow block scope.

**Example:**

```javascript
{
  let a = 10;
  const b = 20;
  var c = 30;
}

console.log(a); // ReferenceError
console.log(b); // ReferenceError
console.log(c); // 30
```

`let` and `const` cannot be accessed outside the block, but `var` can.

## 3. Shadowing

Shadowing happens when we declare a variable inside a scope with the same name as a variable in an outer scope.

The inner variable shadows the outer variable inside its scope.

**Example:**

```javascript
let a = 10;

{
  let a = 20;
  console.log(a); // 20
}

console.log(a); // 10
```

The inner `a` shadows the outer `a`.

After the block ends, the outer variable is accessible again.

## 4. Shadowing with var

`var` behaves differently from `let` and `const` during shadowing.

When we declare `var` inside a normal block, it does not create a new block-scoped variable.

It refers to the same function-scoped or global-scoped variable.

**Example 1: var inside a block**

```javascript
var a = 10;

{
  var a = 20;
  console.log(a); // 20
}

console.log(a); // 20
```

**Explanation:**

- Initially, `a` is 10.
- Inside the block, we declare `var a = 20`.
- Because `var` does not follow block scope, it updates the same variable.
- Outside the block, `a` is now 20.

**Example 2: let inside a block**

```javascript
let a = 10;

{
  let a = 20;
  console.log(a); // 20
}

console.log(a); // 10
```

Here, `let` creates a separate block-scoped variable.

The outer variable remains unchanged.

**Example 3: var and let together**

```javascript
var a = 10;

{
  let a = 20;
  console.log(a); // 20
}

console.log(a); // 10
```

This is legal because `let` creates a separate block-scoped variable.

## 5. Shadowing in Functions

Shadowing also works inside functions.

```javascript
let a = 10;

function test() {
  let a = 20;
  console.log(a); // 20
}

test();

console.log(a); // 10
```

The function has its own local scope. Its variable shadows the outer variable.

## 6. Illegal Shadowing

Illegal shadowing happens when we try to shadow a variable in a way that JavaScript does not allow.

**Example 1: Legal Shadowing**

```javascript
let a = 10;

{
  let a = 20;
}
```

This is allowed.

**Example 2: Illegal Shadowing**

```javascript
let a = 10;

{
  var a = 20;
}
```

This gives a SyntaxError because `var` is not block-scoped and conflicts with the outer `let`.

**Example 3: Legal Shadowing**

```javascript
var a = 10;

{
  let a = 20;
}
```

This is allowed because `let` creates a separate block scope.

**Example 4: Legal Shadowing**

```javascript
var a = 10;

{
  var a = 20;
}
```

This is allowed. Both declarations refer to the same function or global scope variable, depending on the environment.

## 7. Block Scope and Lexical Scope

JavaScript follows lexical scope.

It means a function or block can access variables from its outer scope based on where it is written in the code.

Block scope also follows this rule.

**Example:**

```javascript
let a = 10;

{
  let b = 20;

  console.log(a); // 10
  console.log(b); // 20
}
```

The inner block can access the outer variable `a`.

## 8. Block Scope with Arrow Functions

Arrow functions also follow lexical scope rules.

Variables declared with `let` and `const` inside an arrow function are limited to their block or function scope.

```javascript
let a = 10;

const test = () => {
  let b = 20;
  console.log(a); // 10
  console.log(b); // 20
};

test();

console.log(a); // 10
console.log(b); // ReferenceError
```

The arrow function can access the outer variable `a`, but `b` is accessible only inside the function.

---

## Key Takeaways

- Compound statements group multiple statements inside `{}`.
- `let` and `const` follow block scope.
- `var` does not follow block scope.
- Shadowing means an inner variable hides an outer variable with the same name.
- `let` creates a separate variable inside a block.
- `var` inside a block uses the same function or global scope variable.
- Shadowing works inside blocks and functions.
- Illegal shadowing occurs when declarations conflict across scopes.
- JavaScript follows lexical scope.
- Arrow functions also follow lexical scope rules.
