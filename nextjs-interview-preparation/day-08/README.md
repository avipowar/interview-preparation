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


# Q5. How do you decide whether to use a Server Component or a Client Component?

We decide based on the requirements of our component.

For example, suppose we have an e-commerce website.

We need to fetch product details from the database. For this, we use a Server Component.

We also have an Add to Cart button that needs user interaction and event handling. For this, we use a Client Component.

We use the `"use client"` directive at the top of the file to mark a Client Component.

In Next.js, components are Server Components by default.

This way, we can use Server Components for data fetching and Client Components for user interaction.

---

## Different Ways to Handle Routing in Next.js

Next.js provides two routing systems:

### 1. App Router

- Uses the `app` folder.
- Uses `page.tsx` to create pages.
- Supports nested layouts.
- Server Components are used by default.

Example:

```text
app/
 ├── page.tsx
 ├── about/
 │    └── page.tsx
 └── products/
      └── page.tsx
```

### 2. Pages Router

- Uses the `pages` folder.
- Uses `index.tsx` and other files to create pages.
- Uses `_app.tsx` for shared app-level layouts and setup.

Example:

```text
pages/
 ├── index.tsx
 ├── about.tsx
 └── products.tsx
```

### Navigation Between Pages

We can navigate between pages using two common options.

**1. Link component**

We use `Link` to navigate between pages.

```tsx
import Link from "next/link";

<Link href="/about">About</Link>;
```

**2. useRouter hook**

We use `useRouter` when we want to navigate through code, such as after a button click or login.

```tsx
"use client";

import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <button onClick={() => router.push("/dashboard")}>Go to Dashboard</button>
  );
}
```

**Remember:**

- App Router and Pages Router are routing systems.
- `Link` and `useRouter` help us navigate between pages.
