## Q14. What is the difference between page.tsx and layout.tsx in Next.js?

Suppose we have a website with two pages:

- `/products`
- `/dashboard`

We want to display different content on each page.

Next.js provides `page.tsx` to solve this problem.

Each route has its own `page.tsx` file to display its specific content.

Now, suppose we want to display common UI, like a Navbar and Footer, on both pages.

One approach is to write the Navbar and Footer code inside both page files.

But this creates code duplication, which is not a good approach.

To solve this problem, Next.js provides `layout.tsx`.

We write common UI, like Navbar and Footer, inside the `layout.tsx` file.

This layout shares the common UI with its child pages using the `children` prop.

## Q15. How do you handle a page or product that does not exist in Next.js?

Suppose we have an e-commerce website with a route like `/products/iphone`.

The iPhone product exists in our database.

But what if a user opens `/products/unknown` and that product does not exist?

Instead of showing a random error, Next.js provides `not-found.tsx` to display a custom 404 page.

We can use the `notFound()` function from `next/navigation`.

If the product does not exist in the database, we call `notFound()`.

Next.js then displays the nearest `not-found.tsx` page.

## Q16. How do you fetch data in a Server Component?

We use `async` and `await` because fetching data from a database takes time.

The `async` keyword allows us to use `await` inside a function.

The `await` keyword waits for the data-fetching operation to complete before moving to the next line of code.

After fetching the data, we can use it to display products on the page.
