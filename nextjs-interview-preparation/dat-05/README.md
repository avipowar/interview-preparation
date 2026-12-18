### Q7. What is SSR (Server Side Generation.) in Next.js?

Suppose we have a website and we want to show product details to the user.

Without Server-Side Rendering, the browser may need to download JavaScript, fetch data, and generate HTML.

This process can take time, and users may have to wait to see the product details.

Next.js provides SSR to solve this problem.

With SSR, we fetch data from the database on the server, generate HTML, and send ready HTML to the browser.

The browser receives the HTML and displays the product details.

This can help users see the content sooner.

### Q8. What is SSG (Static Site Generation.) in Next.js?

Suppose we have an e-commerce website.

Inside that website, we have an `/about` page.

This page contains company history, company details, and contact information.

This page content is the same for all users.

Then why do we need to generate HTML again for every request?

Next.js provides SSG to solve this problem.

SSG means Static Site Generation.

SSG generates HTML at build time and reuses that HTML when users request the page.

Next.js stores the generated HTML in the build output.

Build time means the time when Next.js builds our application before deployment.
