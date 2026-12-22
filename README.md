# ShopEase

A responsive storefront built with React 18, Redux Toolkit, React Router and Tailwind CSS.

**Live demo:** https://aravindashok18.github.io/shopease/

## Features

- Product catalogue with search, category, price and rating filters, and four sort orders
- Product page with quantity picker, cart with editable quantities, and wishlist
- Cart and wishlist are saved in `localStorage`, so they survive a page refresh
- Checkout form with an order summary (demo only: no payment is taken and nothing is sent)
- Layout that adapts from phone to desktop

## How it is built

| Part | What it does |
| --- | --- |
| `src/redux/slices/` | Five slices: products, cart, wishlist, filters, auth |
| `productSlice.js` | Loads products from the Fake Store API with Axios thunks. If the API is down, the app uses the sample catalogue in `src/data/products.json` |
| `src/pages/` | Home, ProductDetail, Cart, Wishlist, Checkout, NotFound |
| `src/components/` | Header, FilterSidebar, ProductCard, LoadingSpinner, Footer |

## Run it locally

```bash
npm install
npm start        # http://localhost:3000/shopease
npm run build
```
