# Q8 What is package-lock.json?

In a project, we have a `package.json` file. It stores project information and dependencies.

When we install packages, npm creates or updates the `package-lock.json` file.

It saves the exact versions of all installed packages.

For example, suppose we install React version `19.0.0`.

The lock file saves this exact version.

Now, if our friend downloads the same project and runs `npm install`, npm uses the saved versions from the lock file.

This helps both of us use the same package versions on our computers.

# Q9 Difference Between package.json and package-lock.json

## 1. package.json

`package.json` stores project information, dependencies, and scripts.

It tells npm which packages our project needs and which versions are allowed.

## 2. package-lock.json

`package-lock.json` stores the exact versions of installed packages, including their nested dependencies.

It helps us install the same package versions on different computers.

## Why do we need two files?

Imagine two developers are working on the same project.

The `package.json` file allows compatible package versions. So, different developers might get different versions.

This can sometimes cause different behaviour or bugs.

To solve this problem, npm uses `package-lock.json` to save the exact installed versions.

## Main Difference

- `package.json` gives flexibility. It tells npm what the project needs.
- `package-lock.json` gives consistency. It records the exact dependency versions.

**Remember:** `package.json` defines the requirements, and `package-lock.json` keeps the exact installation details.
