# Routes

The app is a client-side single-page app routed by **React Router**. Each page
lives in this directory and is registered by hand in the route table in
`src/router.tsx`; adding a file here does not create a URL by itself.

## Pages

| File                     | URL                                                          |
| ------------------------ | ------------------------------------------------------------ |
| `index.tsx`              | `/`                                                          |
| `auth.tsx`               | `/auth` (sign in)                                            |
| `signup.tsx`             | `/signup` (sign up)                                          |
| `_authenticated/app.tsx` | `/app` (signed-in only)                                      |
| `__root.tsx`             | app shell, not-found and error pages — preserve `<Outlet />` |

`_authenticated/route.tsx` is the layout for signed-in pages: its loader sends
visitors without a session to `/auth`, and its pages read the user with
`useAuthenticatedUser()`.

Static hosting must send every path to `index.html` (see `vercel.json`) so a
reload on `/app`, `/auth` or `/signup` reaches React Router.
