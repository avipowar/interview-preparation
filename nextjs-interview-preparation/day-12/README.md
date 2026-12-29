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

# Q12. How do you access dynamic route parameters in Next.js?

Suppose we have a folder structure like `app/products/[id]`.

Now, how can `page.tsx` access this dynamic ID?

To solve this problem, Next.js provides a `params` object.

This object contains the dynamic values from the URL.

We can use these values to search for data in the database and display the details.

In Next.js 15 and later, `params` is a Promise, so we use `await` to access its values.

URL ke dynamic parameters by default are strings .

# Q13. What are Nested Layouts in Next.js?

Suppose we have a website with multiple pages, and we want to show the same Navbar and Footer on every page.

One approach is to write Navbar and Footer code inside every page.

But this creates code duplication. If we want to change the Navbar, we have to update it in multiple places.

Next.js provides Layouts to solve this problem.

We create a `layout.tsx` file to define common UI that can be shared across pages.

But what if we want to show a Sidebar only on Dashboard pages?

For this, we can create another `layout.tsx` file inside the Dashboard folder.

This layout contains the Sidebar and renders its page content using `children`.

The Dashboard Layout's output becomes the `children` of the Root Layout.

This is called Nested Layouts because one layout is placed inside another layout.
