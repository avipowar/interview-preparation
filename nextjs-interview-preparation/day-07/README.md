# Q13 What are Route Handlers in Next.js?

Suppose we have a website where we want to fetch user data.

For this, we need to create an API endpoint to handle the request and return user data.

Next.js provides Route Handlers to solve this problem.

We create an `api` folder inside the `app` folder. Inside it, we create a `userData` folder and a special file called `route.ts`.

Inside `route.ts`, we write a `GET()` function to handle the request and return user data.

This way, the frontend can send a request and get user data from the Route Handler.

# Q14 What are Server Actions in Next.js?

Suppose we have a website where we want to save user data in a database without creating a separate API endpoint.

Next.js provides Server Actions to solve this problem.

We create a server function and use the `"use server"` directive to tell Next.js that this function should run on the server.

We can call this function from a Client Component.

The function runs on the server and saves user data in the database.

This way, we can perform server-side operations without creating a separate API endpoint.

# Q15 What is Caching in Next.js?

Suppose we have an e-commerce website where we show product details.

We fetch product data from the database.

Now imagine 100 users open the same product page. If we fetch the same data again and again, it can increase the load on the database and make our website slower.

To solve this problem, Next.js provides caching.

Caching is a process of storing a copy of data so that we can reuse it instead of fetching the same data again and again.

Next.js stores cached data on the server. By default, it can use memory and the filesystem.

This helps reduce repeated database requests and can make our website faster.

But what if the product data changes?

Next.js provides two methods to update cached data:

1. **Time-based revalidation:** We update cached data after a set time.
2. **On-demand revalidation:** We update cached data when we manually trigger revalidation.

This way, we can reuse cached data and keep it updated when needed.
