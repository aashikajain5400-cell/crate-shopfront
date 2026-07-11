# CRATE — Sprint SPA

React + react-router-dom storefront built against `https://dummyjson.com/products`.

## Setup

```bash
npm install
npm run dev
```

Then open the printed local URL (default `http://localhost:5173`).

## What's implemented

**Phase 1 — Base MVP**
- `BrowserRouter` with static routes `/` and `/shop`
- `/shop` renders a product grid fetched from the API
- Clicking a product pushes to `/product/:id`
- `ProductView` reads the id via `useParams()`, fetches that single product, and renders it

**Phase 2 — Priority 1**
- `CartContext` (React Context, no Redux) wraps the app in `main.jsx`
- "Add to cart" on the product view dispatches into the cart via `addToCart()`
- A persistent `Navbar` shows a cart badge that re-renders instantly on any cart mutation

**Phase 3 — Stretch**
- Cart state syncs to `localStorage` on every change and rehydrates on load, so it survives a refresh
- `/login` has a "Login as guest" action backed by `AuthContext`
- `/checkout` is wrapped in a `ProtectedRoute` that redirects unauthenticated users to `/login` (and returns them to `/checkout` after login)

**Since the last pass**
- `/shop` now pulls only the `furniture` category from dummyjson (Annibale Colombo pieces, bedside tables, etc.), capped at 8 items instead of a big unfiltered grid
- Added a Featured / Price high-to-low / Price low-to-high sort control
- Product cards show a clamped description
- New `/cart` route: item list with qty steppers and an order summary (subtotal, tax, shipping, total), leading to "Proceed to Checkout"
- `/checkout` now shows a shipping details form (name, email, address, payment method) alongside an itemized order summary — "Place Order" is disabled until the form is filled in
- Rebuilt the whole visual theme: light background, white rounded cards, blue accent, soft shadows — icon-only cart badge in the navbar, pill-shaped logout button

## File map

```
src/
  context/
    CartContext.jsx   cart state + localStorage persistence
    AuthContext.jsx    mock auth state
  components/
    Navbar.jsx          global nav + cart badge
    ProductCard.jsx      grid item, navigates to /product/:id
    ProtectedRoute.jsx   auth gate for /checkout
  pages/
    Home.jsx
    Shop.jsx
    ProductView.jsx
    Login.jsx
    Checkout.jsx
    NotFound.jsx
  App.jsx     route table
  main.jsx    BrowserRouter + provider tree
  index.css   design tokens + component styles
```

## Latest visual pass

Neo-brutalist: cream background, thick black borders, hard offset shadows
(no blur), sharp corners, coral/lime accents. Also added a "Why shop with
CRATE" feature strip on the homepage (free shipping threshold, guest
checkout, cart persistence, curated stock) and a real product photo in the
hero art panel instead of a decorative gradient.
