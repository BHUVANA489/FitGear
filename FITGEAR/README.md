# FIT GEAR

A sports-first React e-commerce storefront built with JavaScript, React Router and regular CSS. Frontend-only demo: all state is stored in the browser with LocalStorage; there is no backend and no real payment processing.

## Run locally
1. Install Node.js 18+.
2. Open this folder in a terminal.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the Vite URL shown in the terminal.

## Demo admin access
- URL: `/admin-login`
- Email: `admin@fitgear.demo`
- Password: `fitgear123`

The admin dashboard route is guarded by a frontend role check. Customer accounts do not see the dashboard link and cannot open `/admin` without the admin demo login.

## Store features
- Landing page with scroll-reveal sections and sports-wise category browsing.
- Shop all products with 30 demo products across fitness, cricket, football, basketball, badminton, tennis, cycling, swimming and outdoor categories.
- Working navigation from the header, landing-page sports tiles and category browser to filtered product listings.
- Search across product name, brand and category; category, brand, rating and price filters; featured, price, popularity and newest sorting.
- Product details with image switching, sizes, colors, quantity, wishlist, add-to-cart and buy-now.
- Cart quantity controls, remove item, wishlist and browser persistence.
- Coupon dropdown and manual entry: `FIT20` (20%), `MOVE10` (10%), `GEAR15` (15%).
- Demo checkout with UPI, card, cash-on-delivery and net-banking choices.
- Customer login/register validation, profile and sample order history.
- Contact form with frontend confirmation.
- Admin-only dashboard with inventory view and order status controls.

## Notes
- Authentication is simulated and is not secure; it must not be used for real accounts.
- Payment options are UI simulations. No real transaction is collected.
- Products and orders are demo data. Product photos are hosted remotely and require internet access.


## Product photography update

The catalogue now uses product-relevant photographic image URLs instead of the previous illustrated cricket SVGs. Product names and descriptions were adjusted where needed so they describe the pictured item. Product photos are hosted by their original third-party retailers/CDNs and therefore require an internet connection; replace them with properly licensed, locally hosted assets before production use. Product detail galleries show one verified image rather than repeating the same image as a fake second angle.


## Latest usability update
- Sports T-shirts now use four different product image sources instead of repeating the same tee photo.
- Wider desktop filter sidebar with larger controls and improved spacing.
- Added a dedicated Order History page at `/orders`, linked from the customer profile.
- Order tracking timeline: Placed → Confirmed → Packed → Shipped → Out for delivery → Delivered.
- Customers can advance the demo tracking state with “Simulate next update”; admin can also update statuses in the dashboard. All order updates persist in LocalStorage.
- Admin sign-in is discoverable via the small Admin Portal link in the footer. Dashboard access remains role-guarded.


## Landing page experience update

The storefront landing page now includes:
- An animated, responsive hero with a descending/floating shoe visual.
- Three manually navigable campaign slides (arrows, pagination and keyboard arrows).
- Subtle pointer parallax on the hero visual.
- Scroll progress indicator and reduced-motion support.
- Animated marquee, reveal-on-scroll sections, staggered product reveals and interactive collection cards.
- A brand-values section and responsive layouts.

The project remains React + JavaScript + regular CSS. The hero uses remote Unsplash image URLs, so an internet connection is required for those images to load. Store data and checkout remain frontend demo behavior; no backend or real payment processing is included.


## Unified sign-in

Customer and admin access now share the same `/login` page. Choose the Customer or Admin tab. Successful demo admin sign-in opens `/admin` automatically; customer sign-in opens the shop. The legacy `/admin-login` route also opens the same unified sign-in UI.

Demo admin credentials:
- Email: `admin@fitgear.demo`
- Password: `fitgear123`

This is frontend-only demo authentication. It is for UI demonstration and must not be used to protect real customer data or production admin operations. A production store requires server-side authentication and authorization.


Landing page adjustment: removed the oversized floating shoe/product image, its parallax movement, glow, and orbit decorations. The campaign background, animated copy, slider, and scroll experience remain.


## Expanded product catalogue

The demo catalogue now contains 81 products across all 16 departments, with at least five items in every category. Product entries include category-specific image URLs, brand, pricing, discount, rating, popularity, stock, description, sizes and colours. The admin inventory merges newly added catalogue IDs into existing browser-saved inventory so older localStorage data does not hide the new products.

The catalogue is frontend demo data; prices, ratings, stock and reviews are illustrative rather than live retailer inventory.


## T-shirt variants
Sports T-shirt products now offer S, M, L, XL and XXL sizes. Each shirt has its own colour options and a distinct product photo for each colour. Selecting a colour updates the product detail image immediately, and the selected colour image is retained in the cart. Five previously reused product photos were also replaced with distinct matching product images.


## Expanded catalogue update
- 160 products across 16 categories (10 products in each category).
- Gym Wear now includes Men's, Women's, and Unisex products with audience and garment-type labels.
- Gym Wear has 10 individual locally bundled studio product photographs, so those images do not depend on external image hosts.
- The Gym Wear shop filter includes Men, Women, and Unisex options.


## Product detail fixes
- Product detail routes now scroll to the top and reset the gallery, size, colour, and quantity when a product is opened. This prevents the page from landing at the "You May Also Like" section after navigation.
- Colour selection updates the main product image and gallery thumbnails for every product. Exact photographed variants are used where supplied; other products receive a colour-specific visual treatment on their own product photo.
- The selected colour image/treatment is retained in the cart item preview.


## Colour accuracy fix
- Removed whole-image hue rotation from product photos. It was recolouring skin, backgrounds, and other non-product areas.
- Product detail colour changes now use only exact mapped variant photographs. Gym Wear Women's Studio Set (product 97) has separate Plum and Black images; mapped T-shirt products also use their exact colour image URLs.
- For a colour without a mapped photograph, the base image remains unchanged rather than showing an inaccurate skin/background colour shift. Add a genuine variant URL in `shirtColorImages` to enable that colour.


## Gear AI guided offline assistant (no API)
- Gear AI now opens with the requested fitness-advisor and sports-shopping introduction.
- Includes guided goal conversations for weight loss, home/gym/outdoor preferences and beginner experience, plus built-in general fitness explanations.
- Searches the current browser catalogue for real products and filters by category, budget, gender, size, colour and stock where those fields exist. It never fabricates product records, prices, ratings or stock.
- Recommendation cards show catalogue images, prices, original prices, ratings, available sizes/colours and stock status. Users can select a variant, open the product page or add it to the existing shared cart.
- Includes quick prompts for fitness, equipment, sports, clothing and shopping; cart/order/coupon demo support; and a friendly out-of-scope response. New Chat resets the conversation.
- This is an offline scripted/conversation-flow demonstration, **not a real LLM**. It does not understand arbitrary language or typos as reliably as a model-backed assistant; its supported intents and fitness guidance are built into the frontend. No API key, backend server, or API request is required.
- Run with `npm install` and `npm run dev`; only one terminal is needed.

## Shared demo catalogue and admin inventory
- The Admin Products tab now uses the same catalogue state as the storefront and persists it in this browser's localStorage.
- Admins can add products (name, brand, category, price, stock, image URL) and remove products. Changes immediately appear in Shop, product recommendations and Gear AI.
- Exactly five tee products (IDs 3, 10, 38, 39, 40) retain real colour-image variants. Other products do not show a misleading colour selector.
- Orders, cart, catalogue and admin session are local demo data. They are not shared across devices or customers and are not production authentication, inventory or order management. A real multi-user store needs a database and authenticated server APIs.


## Storefront image reliability fix
- Product photos now attempt the original catalogue/admin image first.
- If an original image URL fails, the storefront tries relevant real-photo fallbacks based on the product name (cricket, football, apparel, gym equipment, running, etc.).
- SVG sources are skipped; no SVG illustration is used as a missing-image placeholder.
- The fallback is shared by product cards, detail galleries, cart/wishlist previews and admin previews through the existing SafeImage component.
- Admin-entered image URLs and uploaded image data are not overwritten in the catalogue; the fallback is only used in the rendered view when an image cannot load.
