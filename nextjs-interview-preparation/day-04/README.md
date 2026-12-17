### Q6. What is "use client" in Next.js?

Suppose we have a website with a count and an Increase button.

When the user clicks the button, we want to change the count and update the UI.

This requires user interactivity and event handling.

But how do we tell Next.js that a component needs Client Component features?

Next.js provides a special directive called `"use client"`.

We write `"use client"` at the top of the file.

It tells Next.js that the file needs Client Component features, such as event handling and state.
