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

# Q12 What is a Bundler?

When we build an application, we have many files like JavaScript, CSS, images, and other files.

The browser needs these files to run our application.

Managing these files can be difficult. So, we use a bundler.

A bundler processes our project files and creates optimized output files that the browser can use.

Examples of bundlers are Webpack, Parcel, and Turbopack.

# Q13 What is the dist folder?

When we run the build command, the bundler processes our project files and creates a production build.

For example, Parcel creates a `dist` folder by default.

The `dist` folder contains the processed files, such as:

- JavaScript files
- CSS files
- Images
- HTML files

These files are ready to be served to users.

**Remember:** A bundler processes our files, and the build command creates the production output.

# Q14 What is Browserslist?

Suppose we build a website using modern JavaScript and CSS.

Different users may open our website in different browsers, like Chrome, Firefox, and Safari.

But some older browsers may not support the latest features.

To handle this, we use Browserslist.

It helps us define which browsers our website should support.

Build tools use this information to prepare our code for the selected browsers.

This helps our website work across different browsers.

# Q15 What are Transitive Dependencies?

Suppose we install React in our project.

React may need some other packages to work.

Npm automatically installs those packages for us.

These packages are called transitive dependencies because they are needed by the packages we install directly.

In simple words, when one package needs another package, that package is called a transitive dependency.

# Q16 What is Tree Shaking?

Suppose we have one file with three functions, but we use only one function in our project.

The other two functions are not needed.

Tree Shaking removes unused code from the final build.

This reduces the bundle size and can help our website load faster.
