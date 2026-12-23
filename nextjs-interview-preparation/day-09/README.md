# Q6. What is the difference between SSR, SSG, and ISR?

Suppose we have an e-commerce website.

First, let's understand SSR.

SSR stands for Server-Side Rendering.

When a user requests a page, the server generates the HTML and sends it to the browser.

The browser displays the ready-made HTML to the user.

Now let's understand SSG.

Suppose we have an About page. Its content is the same for all users and does not change frequently.

Generating this page for every request is unnecessary.

To solve this problem, Next.js provides SSG, which stands for Static Site Generation.

With SSG, Next.js generates the page at build time, before deployment, and serves the ready-made page to users.

Now let's understand ISR.

Suppose we have product pages where prices can change.

We don't want to generate every page for every request, but we also want updated data.

For this, Next.js provides ISR, which stands for Incremental Static Regeneration.

With ISR, Next.js generates a static page and can update it using two methods:

1. Time-based revalidation: The page can be regenerated after a set time when a new request comes in.
2. On-demand revalidation: We manually trigger revalidation when data changes.

This way, we can serve static pages and keep the data updated.

# Q7. When should we use SSR instead of SSG?

Suppose we have an e-commerce website with a My Orders page.

User A can see their own orders.

User B can see their own orders.

User C can see their own orders.

We cannot use SSG here because every user has different order details.

SSG generates a static page at build time, which can be served to all users.

So, we use SSR in this situation.

With SSR, the server identifies the logged-in user, fetches their order details and generates the page for that request.

This way, every user can see their own order details.
