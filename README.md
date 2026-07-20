# Inventory Management System

A full-stack Inventory Management System built using the MERN Stack.

## Technologies Used

### Frontend
- React.js
- Vite
- React Router
- Axios
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

---

## Features

### Authentication
- User Login
- User Logout
- Protected Routes

### Product Management
- View Products
- Add Product
- Edit Product
- Delete Product
- Search Products
- Filter by Category
- Filter by Stock Status

### User Management (Admin Only)
- View Users
- Add User
- Edit User
- Delete User

---

## Project Structure

```
InventoryManagementSystem
│
├── client
└── server
```

---

## Installation

### Backend

```bash
cd server
npm install
npm start
```

### Frontend

```bash
cd client
npm install
npm run dev
```

---

## Environment Variables

Create a `.env` file inside the `server` folder.

Example:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/inventoryDB
JWT_SECRET=your_secret_key
```

---

## Default Admin Account

Email

```
ghofran@gmail.com
```

Password

```
123456
```

(Change these credentials according to your database.)

---

## Author

Your Name
