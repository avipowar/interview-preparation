# Q10. What is the difference between SSR and CSR?

**SSR stands for Server-Side Rendering.**

In SSR, the browser sends a request to the server.

The server generates HTML and sends it to the browser.

The browser displays the HTML.

If the page contains Client Components, the browser loads their JavaScript, and React performs hydration to make them interactive.

This allows users to see the page content without waiting for JavaScript to load.

**CSR stands for Client-Side Rendering.**

In CSR, the browser sends a request to the server.

The server sends HTML and JavaScript.

Initially, the HTML may be mostly empty.

The browser loads and executes JavaScript, and React renders the UI.

This can delay the initial display of content because the browser needs to load and execute JavaScript first.

# Q11. What is a Dynamic Route in Next.js?

Before understanding Dynamic Routes, let's understand the problem.

Suppose we have an e-commerce website with 100 products.

Each product has a separate details page.

Creating a separate page for every product is not a good approach.

Next.js provides Dynamic Routes to solve this problem.

We create a folder with a dynamic segment using square brackets, like `[id]`.

A dynamic segment allows us to use different values in the URL.

For example:

- `/products/23`
- `/products/24`
- `/products/25`

Here, 23, 24, and 25 are different values of the dynamic segment.

We create only one `page.tsx` file and use it to display different product details based on the dynamic value.

## Q11. What is a Dynamic Route in Next.js?

Before understanding Dynamic Routes, let's understand the problem.

Suppose we have an e-commerce website with 100 products.

Each product has a separate details page.

Creating a separate page for every product is not a good approach.

Next.js provides Dynamic Routes to solve this problem.

We create a folder with a dynamic segment using square brackets, like `[id]`.

A dynamic segment allows us to use different values in the URL.

For example:

- `/products/23`
- `/products/24`
- `/products/25`

Here, 23, 24, and 25 are different values of the dynamic segment.

We create only one `page.tsx` file and use it to display different product details based on the dynamic value.
