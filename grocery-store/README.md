# Online Grocery Store Management System

A full-stack MERN application for managing an online grocery store with separate dashboards for Users, Sellers, and Admins.

## Tech Stack
- **Frontend:** React, Vite, Tailwind CSS, React Router, Context API
- **Backend:** Node.js, Express.js, MongoDB, Mongoose
- **Authentication:** JWT & bcryptjs

## Features
- **User Authentication:** Login, Register, Role-based routing (Admin, Seller, User).
- **Product Catalog:** Browse, search by keyword, view details.
- **Shopping Cart:** Add, remove, adjust quantity, persist in localStorage.
- **Checkout Flow:** Shipping address, payment method selection, order placement.
- **Admin Dashboard:** Manage users, products, and full order lifecycle tracking.
- **Seller Dashboard:** Add products, track personal stock, and manage seller-specific inventory.

## Getting Started

### Prerequisites
- Node.js (v16+)
- MongoDB (Running locally or MongoDB Atlas URI)

### Environment Variables
Configure your `.env` files.

**Backend (`server/.env`):**
```
MONGO_URI=mongodb://127.0.0.1:27017/grocerydb
JWT_SECRET=yourSuperSecretJWTKey123
PORT=5000
```

**Frontend (`client/.env` - optional):**
```
VITE_API_URL=http://localhost:5000
```

### Installation

1. **Install Backend Dependencies**
```bash
cd server
npm install
```

2. **Run Database Seeder (Populates 100+ random products and mock users)**
```bash
node seeder.js

# Test Credentials:
# Admin: admin@example.com / password
# Seller: seller@example.com / password
# User: user@example.com / password
```

3. **Start Backend Server**
```bash
npm run dev
```
*(Server will run on port 5000)*

4. **Install Frontend Dependencies & Start App**
```bash
cd ../client
npm install
npm run dev
```
*(Client will run on your default Vite port, typcially 5173)*

## Deployment Methods
### Vercel (Frontend)
1. Push your `client` folder or configure Vercel to use the `client` directory as the root.
2. Ensure you add `VITE_API_URL` pointing to your deployed Render URL.

### Render (Backend)
1. Create a New Web Service pointing to your repository.
2. Set Root Directory to `server`.
3. Set the start command to `node server.js`.
4. Add Environment variables (`MONGO_URI`, `JWT_SECRET`).
