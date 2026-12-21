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
