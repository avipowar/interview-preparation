### Q9 What is ISR in Next.js?

Suppose we have an e-commerce website with a product details page.

This page shows the product name, price, and image.

First, let's understand Static and Dynamic Rendering.

In Dynamic Rendering, Next.js creates the page when a user makes a request. The server has to prepare the page for each request.

In Static Rendering, Next.js creates the page at build time, before deployment. It serves the ready page when users visit the website.

But there is a problem. If the product price changes, the page may still show the old price.

To solve this problem, Next.js provides ISR, which means Incremental Static Regeneration.

With ISR, Next.js serves a ready-made page and updates it after a set time.

This way, we don't need to create the page for every request, and users can get updated product data.

### Q10 What is Dynamic Routing in Next.js?

Suppose we have an e-commerce website that shows 1,000 products.

How do we manage these 1,000 products on our website?

Do we create 1,000 different page files?

No. Next.js provides Dynamic Routing to solve this problem.

We create one page using a dynamic route segment like `[id]`.

This ID comes from the URL.

We use this ID to find the correct product and show its details.

This way, one page can show different product details based on the ID.
