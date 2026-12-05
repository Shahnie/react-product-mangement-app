# Product Management App

A React web app for managing a product catalogue. After logging in, users can view, search, add, edit and delete products.
Product data is loaded from the [DummyJSON](https://dummyjson.com/) API.
## Features
- Login page with loading and error messages (mock authentication)
- Logout, and protected routes that send logged-out users back to the login page
- View a list of products with images, prices and details
- Search products by name
- Add a new product
- Edit an existing product
- Delete a product
## Tech Stack
- React (Vite)
- React Router for navigation and protected routes
- Context API for shared state
- Axios for API requests
- React Bootstrap and Material-UI for the interface
- DummyJSON API for product data
## How It Works
*Authentication:*
Login uses mock validation against a demo account, because the public Platzi Fake API was unavailable during development.
On a successful login, the app saves a flag in the browser's localStorage. A `ProtectedRoute` component checks that flag
and redirects to the login page if it is missing, and the Logout button clears it. This is for demonstration only and is 
not real security. The login can be replaced with a call to a real authentication endpoint later.

*Products:*
Products are fetched from DummyJSON when the app loads and stored in a shared Context. DummyJSON simulates add,
edit and delete requests: it returns a successful response but does not save the change on its server. To keep the interface
in sync, the app updates its own state after each action, so changes appear immediately.Changes reset when the page is refreshed.

## Getting Started

```bash
git clone https://github.com/Shahnie/react-product-mangement-app
cd /product_management-sys
npm install
npm run dev
```
The app runs at `http://localhost:5173`.
## What I Learned
- Fetching and displaying data from a REST API in React
- Sharing state across components with the Context API
- Building add, edit and delete flows with forms
- Protecting routes with React Router
- Handling CORS and HTTP/HTTPS issues when calling an external API
## Future Improvements
- Replace the mock login with real token-based authentication
- Connect to a backend so product changes are saved permanently
- Add pagination and category filters
## Author
Shaniya N V | [LinkedIn](https://www.linkedin.com/in/-shaniya)
