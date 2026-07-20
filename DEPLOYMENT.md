# 🚀 Vercel Deployment Guide

This guide explains how your students can deploy both the **React Frontend** and the **Express MVC Backend** to Vercel for free, connecting them to their live **MongoDB Atlas** database.

---

## 📁 Repository Structure
To make deployment simple, the project is structured as a monorepo containing:
-   `/backend` (Express MVC Server with `vercel.json` serverless config)
-   `/frontend` (React + Vite Client)

Students will deploy them as **two separate projects** in their Vercel dashboard. This is the cleanest and most industry-standard way to deploy client-server architectures.

---

## 🛠️ Step 1: Deploy the Backend (Express API)

1.  **Push the code to GitHub**:
    Ensure the entire project is pushed to a GitHub repository.
2.  **Import to Vercel**:
    *   Go to the [Vercel Dashboard](https://vercel.com/dashboard) and click **Add New** > **Project**.
    *   Import your GitHub repository.
3.  **Configure Project Settings**:
    *   **Project Name**: E.g., `session-auth-backend`
    *   **Root Directory**: Set this to `backend` (Vercel will only build and deploy the backend folder).
    *   **Framework Preset**: Select **Other** (it will auto-detect the Node.js environment).
4.  **Add Environment Variables**:
    Under the **Environment Variables** dropdown, add:
    *   `MONGODB_URI`: Paste your MongoDB Atlas connection string (e.g., `mongodb+srv://...`).
    *   `SESSION_SECRET`: Set a secure secret key phrase (e.g., `my-super-secret-key-phrase`).
5.  **Deploy**:
    Click **Deploy**. Once completed, copy the deployed URL (e.g., `https://session-auth-backend.vercel.app`).

---

## 💻 Step 2: Deploy the Frontend (React Vite App)

1.  **Import to Vercel**:
    *   Create another project in the Vercel Dashboard using the same GitHub repository.
2.  **Configure Project Settings**:
    *   **Project Name**: E.g., `session-auth-frontend`
    *   **Root Directory**: Set this to `frontend`.
    *   **Framework Preset**: Select **Vite** (Vercel will automatically configure the build command: `npm run build` and output directory: `dist`).
3.  **Add Environment Variables**:
    Add the backend URL variable so the React app knows where to send requests:
    *   `VITE_BACKEND_URL`: Paste the URL of your **deployed backend** (e.g., `https://session-auth-backend.vercel.app` — **without** a trailing slash).
4.  **Deploy**:
    Click **Deploy**. Open the frontend URL, and you're live!

---

## ⚠️ Important Student Checklists (Gotchas)

### 1. MongoDB Atlas Network Whitelisting
Since Vercel serverless functions run on dynamic IP addresses, the MongoDB Atlas firewall must allow connections from anywhere:
-   In the MongoDB Atlas Dashboard, go to **Security** > **Network Access**.
-   Ensure **`0.0.0.0/0`** (Allow Access from Anywhere) is whitelisted.
-   If omitted, Vercel functions will return `500 Internal Server Errors` because the connection gets blocked.

### 2. CORS Credentials Configuration
If students deploy on different Vercel domains (e.g., `frontend.vercel.app` communicating with `backend.vercel.app`), the browser requires explicit CORS authorization to share cookies:
-   Our backend `server.js` has CORS pre-configured to handle credentials (`credentials: true`).
-   Our frontend `App.jsx` uses `credentials: 'include'` on every fetch request.
-   *Note*: When deploying, students should update the backend `CORS` origin parameter in `server.js` to point to their specific deployed frontend URL instead of `http://localhost:5173` for optimal security!
