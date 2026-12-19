### What is ISR in Next.js?

Suppose we have an e-commerce website with a product details page.

This page shows the product name, price, and image.

First, let's understand Static and Dynamic Rendering.

In Dynamic Rendering, Next.js creates the page when a user makes a request. The server has to prepare the page for each request.

In Static Rendering, Next.js creates the page at build time, before deployment. It serves the ready page when users visit the website.

But there is a problem. If the product price changes, the page may still show the old price.

To solve this problem, Next.js provides ISR, which means Incremental Static Regeneration.

With ISR, Next.js serves a ready-made page and updates it after a set time.

This way, we don't need to create the page for every request, and users can get updated product data.
