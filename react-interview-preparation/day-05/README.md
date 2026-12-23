# Q10 What is node_modules?

`node_modules` is a folder in our project where npm stores all the installed packages.

When we run `npm install`, npm downloads the required packages and saves them inside this folder.

It contains direct dependencies and their nested dependencies.

For example, when we run `npm install react`, npm installs React and saves its code inside `node_modules`.

If we delete the `node_modules` folder, we can install all the required packages again by running `npm install`.

Npm checks the `package.json` file to know which packages our project needs.

It also checks the `package-lock.json` file to get the exact saved versions.

Then, npm downloads and installs those packages inside the `node_modules` folder.

# Q11 Why don't we push node_modules to GitHub?

We don't push the `node_modules` folder to GitHub because it contains many files and takes up a lot of space.

We don't need to upload it because npm can install all the required packages again.

When someone downloads our project and runs `npm install`, npm checks the `package.json` and `package-lock.json` files.

Then, it downloads the required packages and creates the `node_modules` folder again.
