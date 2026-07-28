# 🔐 Auth — Full Stack Authentication Starter

A clean, reusable full-stack authentication boilerplate built with **React**, **Node.js**, **Express**, **MongoDB**, and **JWT** — ready to drop into any project.

---

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19 + Vite |
| Backend | Node.js + Express 5 |
| Database | MongoDB Atlas + Mongoose |
| Auth | JWT (stored in HttpOnly cookie) |
| Styling | Vanilla CSS |

---

## 📁 Project Structure

```
auth/
├── server/               # Express backend
│   ├── config/db.js      # MongoDB connection
│   ├── controllers/      # Auth logic (register, login, logout, me)
│   ├── middleware/       # JWT auth middleware
│   ├── models/           # User model
│   ├── routes/           # API routes
│   └── server.js         # Entry point
│
└── frontend/my-react-app/  # React frontend
    └── src/
        ├── Pages/         # Login, Register, Home
        ├── components/    # Navbar, ProtectedRoute
        └── Services/      # Axios API instance
```

---

## ⚙️ Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/ayushsaini9294/Auth.git
cd Auth
```

### 2. Setup the Backend

```bash
cd server
npm install
```

Create a `.env` file inside `server/`:

```env
PORT=4000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_super_secret_key
```

Start the server:

```bash
npm run dev
```

### 3. Setup the Frontend

```bash
cd frontend/my-react-app
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`  
Backend runs at `http://localhost:4000`

---

## 🔌 API Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/register` | Register new user | ❌ |
| POST | `/api/login` | Login & set cookie | ❌ |
| GET | `/api/me` | Get logged-in user | ✅ |
| POST | `/api/logout` | Clear cookie | ✅ |

---

## 🔒 How Auth Works

1. User registers/logs in → server creates a **JWT**
2. JWT is stored in an **HttpOnly cookie** (not accessible via JS)
3. Every protected request sends the cookie automatically
4. Server validates the JWT via middleware before allowing access

---

## 🌍 Deployment

| Service | Platform |
|---------|----------|
| Frontend | [Vercel](https://vercel.com) |
| Backend | [Railway](https://railway.app) |
| Database | [MongoDB Atlas](https://cloud.mongodb.com) |

> ⚠️ Never commit your `.env` file. It's already in `.gitignore`.

---

## 📄 License

MIT — free to use in any project.
