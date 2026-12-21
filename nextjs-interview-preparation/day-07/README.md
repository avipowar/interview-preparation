# Q13 What are Route Handlers in Next.js?

Suppose we have a website where we want to fetch user data.

For this, we need to create an API endpoint to handle the request and return user data.

Next.js provides Route Handlers to solve this problem.

We create an `api` folder inside the `app` folder. Inside it, we create a `userData` folder and a special file called `route.ts`.

Inside `route.ts`, we write a `GET()` function to handle the request and return user data.

This way, the frontend can send a request and get user data from the Route Handler.
