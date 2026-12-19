# Q2 Why is React called React?

React is called React because it reacts to data changes and updates the UI.

In normal JavaScript, we may need to update the DOM manually.

But React makes UI updates easier.

When data changes, React updates the UI based on that change.

It does not reload the whole page.

## Example counter app

Imagine you have a counter.

When you click the Increase button, the number increases.

In a normal website, the whole page might refresh if it is built that way.

But in React, only the required UI part updates. The whole page does not reload.

# Q3 What is a dependency?

A dependency is something our application needs to work.

## Example: React and React DOM

Suppose we want to create a React application.

For example, we want to build a counter app. To do that, we need to create a component.

But how can we create and display that component?

We use dependencies like React and React DOM.

React helps us create components, and React DOM renders those components in the browser.

# Q4 What is a package?

Suppose we have a website, and we need icons on that website.

Instead of creating every icon ourselves, we can use an icon package.

A package contains ready-made code that we can install and use in our project.

It saves time because we don't have to write everything from scratch.

# Q5 What is a normal dependency?

Suppose we are building a website, and we want to add a search icon.

We need the icon package during development to add the icon.

We also need that package after development is complete because users still need to see the search icon.

Such packages are called normal dependencies.

# Q6 What is a development dependency?

A development dependency is a package that we need only during development.

For example, ESLint helps us find mistakes in our code.

We use it while writing code, but users don't need it when they use our website in production.

That's why ESLint is a development dependency.
