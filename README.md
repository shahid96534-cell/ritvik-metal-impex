# Ritvik Metal Impex — Full Stack MERN Website

## 🚀 Quick Start (VS Code)

### Prerequisites
- Node.js (v18+) installed
- MongoDB installed and running locally
- VS Code

---

## Step 1: Start MongoDB

**Windows:**
```
net start MongoDB
```
Or open **MongoDB Compass** and connect to `mongodb://localhost:27017`

**Mac/Linux:**
```
brew services start mongodb-community
```

---

## Step 2: Setup Backend (Server)

Open VS Code terminal:

```bash
cd server
npm install
npm run dev
```

You should see:
```
🚀 Server running on http://localhost:5000
✅ MongoDB Connected
✅ Default admin created: admin@rmi.com / admin123
```

---

## Step 3: Setup Frontend (Client)

Open a **second terminal** in VS Code:

```bash
cd client
npm install
npm run dev
```

You should see:
```
➜  Local:   http://localhost:5173/
```

---

## 🌐 Open the Website

- **Website:** http://localhost:5173
- **Admin Login:** http://localhost:5173/admin
  - Email: `admin@rmi.com`
  - Password: `admin123`

---

## 📁 Project Structure

```
Ritvik_Metal_Impex/
│
├── client/                  ← React Frontend (Vite)
│   └── src/
│       ├── assets/          ← logo.png
│       ├── components/      ← Navbar, Footer
│       ├── pages/           ← Home, About, Products, Gallery, Contact, Admin
│       └── services/        ← API calls, Auth context
│
├── server/                  ← Node.js + Express Backend
│   ├── models/              ← MongoDB schemas
│   ├── routes/              ← API routes
│   ├── middleware/          ← JWT auth
│   ├── uploads/             ← Product images (auto-created)
│   └── server.js            ← Entry point
│
└── README.md
```

---

## ✅ Features

- **Home** — Hero section, stats, highlights, CTA
- **About** — Company story, values, industries served
- **Products** — Filter by category, product cards
- **Product Detail** — Specs table, enquiry button
- **Gallery** — Image grid from uploaded products
- **Contact** — Inquiry form → saved to MongoDB
- **Admin Login** — JWT protected
- **Admin Dashboard** — Add/Edit/Delete products, view inquiries, upload images

---

## 🔧 Change Admin Credentials

Edit `server/.env`:
```
ADMIN_EMAIL=your@email.com
ADMIN_PASSWORD=yourpassword
```
Then delete the admin from MongoDB and restart the server to recreate.

---

## 🌍 Deployment

- **Frontend:** Deploy `client/` to Vercel or Netlify
- **Backend:** Deploy `server/` to Railway, Render, or VPS
- **Database:** Use MongoDB Atlas (free cloud MongoDB)
