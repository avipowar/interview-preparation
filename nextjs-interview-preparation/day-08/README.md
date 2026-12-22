# Q1. Can a Server Component render a Client Component?

Yes, a Server Component can render a Client Component.

For example, suppose we have an e-commerce website.

We want to show product details like the product name and price. We also want to show an Add to Cart button.

We can use a Server Component to fetch and display product details.

For the Add to Cart button, we can use a Client Component because it needs user interaction.

Next.js allows us to render Client Components inside Server Components.

This way, we can use server-side features and client-side interactivity together.

# Q2. Can a Client Component render a Server Component?

A Client Component cannot directly import a Server Component.

The reason is that a direct import can bring server-only code and its dependencies into the client-side module graph.

But we can pass a Server Component as children to a Client Component through a Server Component parent.

For example, suppose we have an e-commerce website.

We have a Navbar that needs user interaction, so we create it as a Client Component.

We also have a UserProfile component that fetches user data from the database, so we create it as a Server Component.

We can render both components inside a Server Component parent and pass UserProfile as children to Navbar.

This way, we can show Server Component content inside a Client Component without directly importing it.

# Q3. Can we use useState inside a Server Component?

No, we cannot use `useState` inside a Server Component.

This is because Server Components do not support state or event handling.

`useState` needs Client Component features to store and update values when users interact with the UI.

So, we use a Client Component when we need `useState`.

# Q4. Can we fetch data inside a Client Component?

Yes, a Client Component can fetch data from an API.

For example, suppose we have a website with a button inside a Client Component.

When the user clicks the button, we handle the click event and call a function.

That function uses `fetch()` to get data from an API.

We store the returned data in a state variable using `useState`.

When the state changes, React re-renders the UI and displays the updated data.
