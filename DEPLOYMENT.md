# Deploying to Render
This guide walks you through deploying your Doctor Search Website (MERN Stack) to Render.

## Prerequisites
- A GitHub account with your project pushed to a repository.
- A [Render](https://render.com/) account.

## Part 1: Deploying the Backend (Server)
1.  **Create a Web Service on Render**
    - Click **New +** and select **Web Service**.
    - Connect your GitHub repository.

2.  **Configure the Service**
    - **Name**: `doctor-search-server` (or similar)
    - **Root Directory**: `server`
    - **Runtime**: `Node`
    - **Build Command**: `npm install`
    - **Start Command**: `node index.js`

3.  **Environment Variables**
    - Scroll down to "Environment Variables" and add:
        - `Key`: `PORT`, `Value`: `5001` (or let Render assign one, usually `10000`, but your code uses `PORT` env var so it will adapt).
        - `Key`: `EMAIL_USER`, `Value`: (Your email address)
        - `Key`: `EMAIL_PASS`, `Value`: (Your email password or App Password)
        - `Key`: `JWT_SECRET`, `Value`: (Your secret key)
    - **Note**: The server uses local JSON files for data. On Render (free tier), the filesystem is ephemeral, meaning **data written to disk (like new bookings or users) will disappear when the server restarts**. For a persistent production app, you should eventually switch to MongoDB Atlas.

4.  **Deploy**
    - Click **Create Web Service**. Wait for the specific URL (e.g., `https://doctor-search-server.onrender.com`). **Copy this URL.**

## Part 2: Deploying the Frontend (Client)
1.  **Create a Static Site on Render**
    - Click **New +** and select **Static Site**.
    - Connect the *same* GitHub repository.

2.  **Configure the Site**
    - **Name**: `doctor-search-client`
    - **Root Directory**: `client`
    - **Build Command**: `npm run build`
    - **Publish Directory**: `dist`

3.  **Environment Variables**
    - Click **Advanced** or **Environment Variables**.
    - Add the following variable so your client knows where the server is:
        - `Key`: `VITE_API_URL`
        - `Value`: `https://doctor-search-server.onrender.com` (The URL you copied from Part 1).

4.  **Deploy**
    - Click **Create Static Site**.
    - Render will build your React app. Once finished, it will give you a URL (e.g., `https://doctor-search-client.onrender.com`).

## Verification
- Visit your Client URL.
- Try to search for doctors (This reads from `doctors.json`).
- Try to register/login (Writes to `users.json` - remember this is temporary on Render free tier).
- **Your local environment remains unchanged.** You can still run `npm run dev` locally, and it will use `http://localhost:5001` because of the `.env` file we created.
