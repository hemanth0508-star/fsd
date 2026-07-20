# Express Session Authentication (No JWT) - React & Express MVC

This repository showcases a complete, secure, and production-ready **Cookie-Session Authentication system** built using **React** (frontend) and **Express** (backend). It is designed as a clear, educational demonstration for students to learn stateful authentication flows without relying on JSON Web Tokens (JWT).

---

## 🏗️ Project Architecture

This application is split into two main sections:
1.  **`/backend`**: Express REST API following the **MVC (Model-View-Controller)** pattern. Connected to a live MongoDB Atlas cluster, it handles database actions via Mongoose and session management using `connect-mongo`.
2.  **`/frontend`**: React client bootstrapped with Vite. It features a modular component layout (Dashboard, Login, Register, Interactive Diagrams, and Concept comparative sheets).

---

## 🔑 Session Cookie Authentication Flow (vs JWT)

Unlike JWTs which are stateless and stored in browser memory/localStorage (vulnerable to XSS scripts), traditional session authentication is stateful and highly secure:

1.  **Registration/Login**: The React frontend sends user credentials to the Express API.
2.  **Session Instantiation**: The Express controller validates credentials, generates a unique Session ID, saves it to the MongoDB database, and stores session data (user username, name) inside it.
3.  **Secure Cookie Set**: The server responds with a `Set-Cookie` header containing the Session ID. The browser automatically saves this cookie with the `HttpOnly` and `SameSite: Lax` flags enabled.
4.  **Automatic Auth Sync**: Every subsequent request from React automatically carries the cookie back to the Express server. Because the cookie has `HttpOnly` enabled, **client-side Javascript has zero access to it**, fully protecting the session from XSS token theft!
5.  **Revocation**: Clicking "Sign Out" instantly deletes the session document from MongoDB Atlas, invalidating the session immediately.

---

## ⚙️ How to Run Locally

### 1. Prerequisite
*   Install [Node.js](https://nodejs.org) (v16 or higher).
*   Create a free MongoDB database cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).

### 2. Configure Environment Variables
Create a file named `.env` in the `/backend` folder:
```env
# backend/.env

# Paste your actual connection URI from the MongoDB Atlas Dashboard
# Note: If your password contains special characters (like '@'), URL-encode it (e.g. '@' becomes '%40')
MONGODB_URI=mongodb+srv://<username>:<db_password>@cluster.xxxx.mongodb.net/dbname

# Secret key used to sign session cookies
SESSION_SECRET=my-super-secret-key-phrase
```

### 3. Run the Backend Server
Navigate to the `backend` folder, install dependencies, and run:
```bash
cd backend
npm install
node server.js
```
*The server will boot up on `http://localhost:5000`.*

### 4. Run the React Client
Open a new terminal window, navigate to the `frontend` folder, install dependencies, and run:
```bash
cd frontend
npm install
npm run dev
```
*The Vite frontend will boot up on `http://localhost:5173`.*

---

## 🚀 How to Host on Vercel

Students can deploy the frontend and backend as **two separate projects** on Vercel in a few simple clicks:

### Step 1: Deploy the Backend API
1.  Go to the [Vercel Dashboard](https://vercel.com) and click **Add New** > **Project**.
2.  Import your Git repository.
3.  Configure Project Settings:
    *   **Project Name**: `session-auth-backend`
    *   **Root Directory**: Set this to **`backend`**
    *   **Framework Preset**: Select **Other**
4.  Add Environment Variables:
    *   `MONGODB_URI` (your MongoDB Atlas connection string)
    *   `SESSION_SECRET` (your secure session secret key)
5.  Click **Deploy** and copy your deployed URL (e.g., `https://session-auth-backend.vercel.app`).

### Step 2: Deploy the Frontend Client
1.  Create another project in the Vercel Dashboard using the same repository.
2.  Configure Project Settings:
    *   **Project Name**: `session-auth-frontend`
    *   **Root Directory**: Set this to **`frontend`**
    *   **Framework Preset**: Select **Vite**
3.  Add Environment Variables:
    *   `VITE_BACKEND_URL`: Paste your **deployed backend URL** (e.g., `https://session-auth-backend.vercel.app` — *make sure to omit any trailing slash*).
4.  Click **Deploy**. Once completed, open the frontend link, and you are live!

### ⚠️ Critical Deployment Checklist
-   **Atlas IP Whitelisting**: Vercel functions execute on dynamic IPs. You **must** whitelist `0.0.0.0/0` (Allow Access from Anywhere) in your **MongoDB Atlas > Network Access** panel, or the Vercel backend will crash with a connection error.
-   **SameSite/HTTPS Cookies**: When hosted live, Vercel serves applications over secure HTTPS. Browser cookie handshakes (`HttpOnly` / `SameSite: Lax`) will work seamlessly between the two Vercel domains.
