# Q8. What happens when a user opens a Next.js page?

When a user opens a Next.js page, the browser sends an HTTP request to the Next.js server.

First, Next.js matches the URL with the correct route.

Then, the Server Component executes on the server and fetches the required data.

Next.js prepares the response, which includes HTML and RSC Payload, and sends it to the browser.

The browser displays the HTML on the screen.

After that, the Client Component's JavaScript loads and executes in the browser.

Finally, React performs hydration. It connects the event handlers to the existing HTML and makes the Client Components interactive.

This is how a Next.js page is loaded and becomes interactive.
