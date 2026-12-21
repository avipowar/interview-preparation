## Q5. Why did you use App Router in ZeroBug?

I used App Router because my application needs some pages, such as Repositories, Settings, and Dashboard.

In React, we usually need an extra library like React Router for routing.

But Next.js provides a built-in routing system called App Router.

We create folders and add a `page.tsx` file inside each folder. Next.js uses this structure to create routes.

## Q6. Why do you use both Server and Client Components in ZeroBug?

In ZeroBug, I use Client Components for user interactions.

For example, when a user clicks the Sync Repository button, the Client Component handles the click.

Then, server-side code triggers an Inngest background job.

The job fetches the repository code, creates chunks, generates embeddings, and stores them in Pinecone.

That's why we need both Client and Server Components.

## Q7. Can you explain the overall architecture of ZeroBug?

First, the user logs in with GitHub and installs our GitHub App.

After installation, we get the GitHub Installation ID and save it in our database.

We use this ID to access the user's repositories and fetch their code.

Then, we divide the code into smaller chunks, generate embeddings, and store them in Pinecone.

When a user creates a Pull Request on GitHub, our webhook triggers the review process.

We fetch the Pull Request changes and use the relevant repository context from Pinecone.

Then, our AI reviews the code and posts suggestions as comments on GitHub.
