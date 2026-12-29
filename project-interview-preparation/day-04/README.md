# Q10. Why did you use Better Auth in ZeroBug?

I used Better Auth because I didn't want to build the authentication system from scratch.

In my application, I wanted users to log in using their GitHub accounts instead of creating a separate username and password.

Better Auth helped me implement GitHub login and manage authentication and user sessions easily.

# Q11. How does Login with GitHub work in ZeroBug?

First, the user visits my website and clicks the Login with GitHub button.

Then, the user is redirected to GitHub, where GitHub handles authentication and asks for permission to share basic user information with ZeroBug.

After successful authorization, GitHub redirects the user back to ZeroBug with a temporary Authorization Code.

Better Auth exchanges this code for an Access Token.

Using this Access Token, Better Auth fetches the user's basic information from the GitHub API and identifies the user.

Finally, Better Auth creates a user session and stores a session cookie in the browser.
