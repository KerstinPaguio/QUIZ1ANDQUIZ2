
# Charlotte Folk — color selector storefront

A responsive, single-page Charlotte Folk storefront built with React and
JavaScript. The catalog features 12 different products across clothing,
accessories, knitwear, outerwear, and activewear. Product cards and details
support color-specific photographs, size selection, and a working shopping bag
preview.

## About the reference brand

Charlotte Folk is a fashion label whose online store presents clothing and
other lifestyle products. This frontend is a small, independent rehaul exercise
focused on a product detail experience rather than a full commerce backend.
Product text and prices in the app are demonstration data; the displayed
product and color photographs are sourced from Charlotte Folk's official
product listings.

### Why rework this screen?

This exercise brings the selected color, its matching product photo, and the
shopping bag choice together in one clear flow. Small circular swatches,
responsive product details, size selection, and a visible bag summary make the
color choice easier to understand on desktop and mobile. The original listing
is provided for reference; this project is not affiliated with Charlotte Folk.

**Current website:** [https://charlottefolk.com](https://charlottefolk.com)  
**Product and color references:**
[Charlotte Folk product catalog](https://charlottefolk.co/collections/all) and
[Slim-Fit Short-Sleeve Top](https://charlottefolk.co/products/slim-fit-short-sleeve-top)

The product listings provide separate official Shopify CDN image URLs for
available colors. Those actual photographs are stored with the product data in
`src/data/products.js`; no CSS image recoloring is used.

## Screens and interactions

The app is a single-page experience with no route changes or page reloads:

- **Collection (`#collection-grid`)** — 12 product cards with categories,
  prices, color swatches, and instant color-specific image previews.
- **Product detail (`#product`)** — product image, description, color swatches,
  size options, and add-to-bag action for the chosen item.
- **Shopping bag drawer** — shows each selected product, its color, size,
- **Checkout (`/checkout`)** — customer and shipping form with validation,
  order summary, shipping fee, and total.
- **Order confirmation (`/order-confirmation/:orderNumber`)** — generated
  order number, submitted customer details, and a final order summary.
- **Brand note (`#story`)** — a short closing message below the product view.

Color options are reusable and data-driven. Selecting a swatch updates that
product's photograph and selected color label immediately. Product details
retain the card's current color; adding the item copies its exact color, image,
and selected size into the bag. The bag supports quantity changes and removal,
and updates its subtotal and total as items change. Single-color products show
their color name without selection controls.

Checkout requires a name, valid email and phone number, shipping address, city,
and postal code. Order notes are optional. The demo charges a ₱150 shipping fee
below ₱3,000 and offers complimentary shipping on orders at or above ₱3,000.
Submitting a valid form creates an in-memory order confirmation and clears the
bag. No payment information is requested or sent to a service.

## Run locally

Requirements: Node.js and npm.

### Windows (PowerShell)

```powershell
cd path\to\QUIZ1ANDQUIZ2\frontend
npm install
npm start
```

### macOS (Terminal)

```sh
cd path/to/QUIZ1ANDQUIZ2/frontend
npm install
npm start
```

The development server opens at [http://localhost:3000](http://localhost:3000).
Stop it with `Ctrl+C`.

## Tests and production build

Run the focused React tests:

```sh
npm test -- --watchAll=false
```

Create a production build:

```sh
npm run build
```

## Implementation notes

- React with JavaScript in `.js` files (no TypeScript or `.jsx` files).
- Create React App (`react-scripts`) provides the development server and build;
  Vite is not installed or used.
- React Router handles `/`, `/checkout`, and
  `/order-confirmation/:orderNumber` without full-page navigation.
- React Context shares shopping bag contents and totals across screens.
- Product information is maintained separately in `src/data/products.js`.
- Bootstrap utility/layout classes are provided by the Bootswatch Lux theme.
  The interface uses custom React components rather than Bootstrap React
  components or other UI component libraries.
- The product image assets are hosted on Charlotte Folk's official Shopify
  image CDN and require an internet connection to load.

