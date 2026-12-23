# Q8. How is your project folder structure organized?

I organized my project into different folders.

- `app`: Contains pages, layouts, and routes.
- `components`: Contains reusable UI components.
- `features`: Contains code related to different features.
- `hooks`: Contains custom React hooks.
- `lib`: Contains shared helper code and configurations.
- `prisma`: Contains the database schema and migrations.
- `public`: Contains static files like images and icons.

Inside the `app` folder, I created two route groups: `(auth)` and `(protected)`.

The `(auth)` folder contains authentication-related pages, like the Sign In page.

The `(protected)` folder contains pages that only logged-in users can access.

I used parentheses because I don't want the folder name to appear in the URL.

For example, I want `/sign-in` instead of `/auth/sign-in`.

Next.js provides Route Groups for this purpose.

# Q9. Which technologies did you use in ZeroBug, and why?

I used Next.js to build my application.

I used Better Auth to implement GitHub login.

I used PostgreSQL to store application data and Prisma to communicate with the database.

I created a GitHub App to access users' repositories and Pull Requests.

I used Pinecone to store code chunks and their embeddings. It helps me search for relevant code based on its meaning.

I used Inngest to perform background jobs like repository syncing and AI code reviews.

I used OpenRouter to connect with different AI models and generate code reviews.

Finally, I used Razorpay to handle payments when users upgrade to the Pro plan.
