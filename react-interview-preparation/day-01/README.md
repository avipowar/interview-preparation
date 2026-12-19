## Q1 What is CORS and why do we need it?

Suppose we have two websites.

Website A is a shopping website, and Website B is a bank website.

Website A wants to get data from Website B.

But the browser does not allow one website to freely read data from another website because it can be a security risk.

To solve this problem, browsers use the Same-Origin Policy.

CORS means Cross-Origin Resource Sharing.

CORS allows a server to specify which websites can access its resources.

Suppose Website A wants data from Website B.

Website B's server sends a special header to the browser.

The browser checks this header.

If Website A is allowed, its JavaScript can read the response. Otherwise, the browser blocks JavaScript from reading the response.

We can also use the `crossorigin` attribute to tell the browser how to make certain cross-origin requests, with or without credentials.
