# Q11 What are Layouts in Next.js?

Suppose we have an e-commerce website with 10 pages.

We want to show the same Navbar and Footer on every page.

One way is to write the Navbar and Footer code inside every page. But this is not a good approach because we have to repeat the same code again and again.

Next.js provides Layouts to solve this problem.

We write the common UI, like Navbar and Footer, inside the layout file.

We also use `children` to show the content of the current page.

This way, we can share the same Navbar and Footer across multiple pages without repeating the code.

# Q12 What are Loading and Error UI in Next.js?

Suppose we have an e-commerce website where we fetch product data from a database.

Fetching the data takes 3 seconds.

Instead of showing a blank screen, we can show a loading UI, like a spinner or skeleton screen.

For this, Next.js provides a special file called `loading.tsx`.

Now suppose something goes wrong while fetching the data, like a network error.

Instead of showing a broken page, we can show a user-friendly message.

For this, Next.js provides a special file called `error.tsx`.

This way, users get a better experience while loading data or when an error occurs.
