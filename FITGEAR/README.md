# 🏋️ FITGEAR – Sports & Fitness E-Commerce Website

FITGEAR is a modern, responsive sports and fitness e-commerce website built using React, JavaScript, HTML and CSS. It provides a complete shopping experience for sports products, gym equipment, sportswear and fitness accessories.

## 🚀 Features

### 1. Home Page
- Modern and responsive landing page.
- Animated hero banner with multiple campaign slides.
- Sports category browsing.
- Featured and trending products.
- Promotional sections and brand highlights.

### 2. Product Shopping
- 160 products across 16 categories.
- Individual product images.
- Product search functionality.
- Category and brand filters.
- Minimum rating and maximum price filters.
- Product sorting by price, popularity and featured products.
- Product details with images, sizes, colours and quantity selection.
- Quick Add to Cart functionality.

### 3. Product Categories
- Running Shoes
- Training Shoes
- Gym Wear
- Sports T-Shirts
- Sports Shorts
- Fitness Equipment
- Gym Bags
- Cricket
- Football
- Basketball
- Badminton
- Tennis
- Cycling
- Swimming
- Outdoor & Adventure
- Accessories

### 4. Shopping Cart & Wishlist
- Add and remove products.
- Update product quantities.
- Add products to wishlist.
- View cart and wishlist items.
- Persistent browser storage using LocalStorage.

### 5. Gear AI Assistant
- Interactive fitness and shopping assistant.
- Guided fitness goal conversations.
- Sports and fitness product suggestions.
- Product recommendations based on the available catalogue.
- Product details, prices and availability.
- Quick access to product pages and shopping cart.

### 6. User Authentication
- Customer login and registration.
- Admin login.
- Customer profile.
- Order history.
- Order tracking interface.

### 7. Admin Dashboard
- Admin login and dashboard.
- View product inventory.
- Add new products.
- Update product information through the available admin controls.
- Remove products.
- Manage demo order statuses.
- Storefront and admin catalogue synchronization.

### 8. Checkout
- Multiple demo payment options:
  - UPI
  - Credit/Debit Card
  - Cash on Delivery
  - Net Banking
- Coupon code functionality.

Available coupon codes:
- FIT20 – 20% Discount
- MOVE10 – 10% Discount
- GEAR15 – 15% Discount

### 9. Product Image Management
- Individual product images.
- Category-relevant image fallback.
- Automatic fallback attempts when an original image fails to load.
- SVG fallback placeholders skipped.
- Admin-entered image URLs preserved.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript | Application functionality |
| HTML5 | Website structure |
| CSS3 | Styling and responsive design |
| Vite | Development server and build tool |
| React Router | Page navigation |
| Framer Motion | Animations |
| Lucide React | Icons |
| LocalStorage | Browser-side data persistence |

## 📂 Project Structure

```text
FITGEAR/
│
├── public/
│   └── images/
│
├── src/
│   ├── App.jsx
│   ├── data.js
│   ├── main.jsx
│   ├── styles.css
│   └── landing.css
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## ⚙️ Installation & Setup

### Step 1: Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/FITGEAR.git
```

### Step 2: Navigate to Project Folder

```bash
cd FITGEAR
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Start Development Server

```bash
npm run dev
```

### Step 5: Open in Browser

Open the localhost URL displayed in your terminal.

Usually:

```text
http://localhost:5173
```

## 🔐 Demo Admin Login

**Email:**
```text
admin@fitgear.demo
```

**Password:**
```text
fitgear123
```

Open the login page and select the Admin option.

## 📦 Production Build

To generate the production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## ⚠️ Project Limitations

- This is a frontend-only demonstration project.
- No backend or database is connected.
- Authentication is simulated and is not secure.
- Product information and orders are demo data.
- Cart, wishlist and catalogue data are stored in browser LocalStorage.
- Payment options are demonstrations; no real transactions are processed.
- Gear AI is a predefined frontend assistant, not a live AI model.
- Some product images require an internet connection.

## 🔮 Future Enhancements

- Backend integration using Java and Spring Boot.
- MySQL database integration.
- Secure authentication and authorization.
- Real payment gateway integration.
- Live order tracking.
- AI-powered shopping assistant.
- Real-time inventory management.

## 👩‍💻 Project Information

**Project Name:** FITGEAR

**Project Type:** Sports & Fitness E-Commerce Website

**Frontend:** React.js, JavaScript, HTML5, CSS3

**Build Tool:** Vite

**Storage:** LocalStorage

---

⭐ If you like this project, consider giving the repository a star!

**FITGEAR – Gear Up. Train Hard. Perform Better.**
