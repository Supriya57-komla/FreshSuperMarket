# 🛍️ Amacart — Premium E-Commerce Storefront

Welcome to **Amacart**, a state-of-the-art, fully responsive React e-commerce web application! Designed with modern aesthetics, smooth micro-interactions, and premium styling, Amacart offers a seamless shopping experience for electronics, fashion, home goods, books, and beauty products.

---

## 🌟 Key Features

*   🔒 **Secure Authentication**: Register new accounts or log in. Users get client-side sessions saved securely.
*   🛒 **Interactive Shopping Cart**: Add, update quantities, remove items, and see calculations in real time.
*   🎟️ **Coupon Code System**: Apply promo codes (like `WELCOME50`, `AMAZON20`, `FLIPKART10`) at checkout to get instant discounts.
*   💳 **Checkout & Payment Simulation**: Input shipping addresses, select payment methods, and place mock orders.
*   📦 **Order History**: View past orders, order status (Pending, Shipped, Delivered), and detailed receipts in your profile.
*   📊 **Powerful Admin Dashboard**: 
    *   Manage products (Add, Edit, Delete).
    *   Update order fulfillment statuses.
    *   Promote users to Admins or demote them.
    *   Analyze sales metrics with beautiful charts (Revenue, Customer counts, Category breakdown, and Payment methods).
*   🌓 **Dark Mode Support**: Toggle between light and dark themes seamlessly.
*   ✨ **Client-Side Persistence**: The entire catalog, user base, cart, and orders are persisted in your browser's `localStorage` so your data is saved even after refreshing!

---

## 🛠️ Technology Stack

*   **Frontend Library**: [React 19](https://react.dev/)
*   **Build Tool**: [Vite 8](https://vite.dev/)
*   **Styling (CSS)**: [Tailwind CSS v4](https://tailwindcss.com/)
*   **Icons**: [Lucide React](https://lucide.dev/)
*   **Data Visualization**: [Recharts](https://recharts.org/) (for dashboard analytics)
*   **Routing**: [React Router DOM v7](https://reactrouter.com/)

---

## 💻 Getting Started

Follow these steps to run the project locally on your machine:

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed.

### Installation
1. Clone this repository (or navigate to the project directory):
   ```bash
   cd hello
   ```
2. Install the required dependencies:
   ```bash
   npm install
   ```

### Running Locally
To launch the local development server:
   ```bash
   npm run dev
   ```
   Open your browser and navigate to the local address displayed in the terminal (usually `http://localhost:5173`).

### Creating a Production Build
To compile the application into static files for production deployment:
   ```bash
   npm run build
   ```
   The production-ready assets will be generated in the `dist/` directory.

---

## 🔑 Default Accounts

Use these pre-populated credentials to explore the app immediately:

### 👤 Customer Account
*   **Email**: `user@example.com`
*   **Password**: `password`

### 👑 Admin Account
*   **Email**: `admin@example.com`
*   **Password**: `admin`

*(Logged-in admins can access the **/admin** panel via the link in the navigation bar to manage catalogs and view interactive sales charts).*

---

## 📄 License
This project is open-source and available under the MIT License.
