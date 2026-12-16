### Q4. What are Server Components in Next.js?

Before understanding Server Components, let's understand the problem.

I want to fetch user data from a database, but I don't want to expose database secrets in the browser.

Next.js provides Server Components to solve this problem.

In the App Router, components are Server Components by default.

Server Components allow us to fetch data directly from the database without exposing database secrets to the browser.

The server generates HTML and sends it to the browser.

### Q5. What are Client Components in Next.js?

Before understanding Client Components, let's understand the problem.

Suppose I want to show a Login button in the UI. When the user logs in, I want to change the Login button to a Logout button.

To handle this change, we need to handle user interactions and update the UI.

Next.js provides Client Components to solve this problem.

Client Components allow us to handle events and user interactions, like button clicks and typing.

We use Client Components when we need interactivity in our website.
