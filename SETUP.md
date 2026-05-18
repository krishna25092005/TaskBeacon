# Quick Setup Guide

This guide will help you get the backend and frontend running together.

## Prerequisites
- Node.js (v18+) and npm installed
- Two terminal windows (one for backend, one for frontend)

## Step 1: Backend Setup (Terminal 1)

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Generate Prisma client:
```bash
npx prisma generate
```

4. Create and run database migrations:
```bash
npx prisma migrate dev --name init
```
This will:
- Create a SQLite database at `server/dev.db`
- Apply all migrations
- Show output: Migration ... has been applied

5. Start the server:
```bash
npm run dev
```

Expected output:
```
Server listening on http://localhost:4000
```

**Keep this terminal open.** The server will auto-reload when files change (thanks to nodemon).

---

## Step 2: Frontend Setup (Terminal 2)

1. From the project root (not the server folder), install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

Expected output:
```
VITE v... ready in ... ms
➜  Local:   http://localhost:5173/
```

---

## Step 3: Test the Connection

1. Open http://localhost:5173 in your browser
2. Click the **"Check backend"** button (top right area, next to "Sign in")
3. You should see a green toast: "Backend reachable: true"

If you see a red toast "Cannot reach backend...", the server is not running. Go back to Terminal 1 and check the output.

---

## Step 4: Sign Up & Sign In

1. Click **"Get Started"** on the landing page
2. Fill in Name, Email, Password
3. Click **"Create account"**
4. You should be redirected to the app dashboard at `/app`
5. Click the profile avatar (top right) to see your name and a "Log out" button

---

## Troubleshooting

### "Cannot reach the backend at http://localhost:4000"

**Problem:** Server is not running or not reachable.

**Solution:**
- Confirm Terminal 1 shows "Server listening on http://localhost:4000"
- If not, check for errors in Terminal 1
- Make sure port 4000 is not in use (Windows: `netstat -aon | findstr :4000`)
- Restart the server

### "Prisma migration error"

**Problem:** Database migration failed.

**Solution:**
```bash
cd server
npx prisma migrate reset --force
npm run dev
```

### "npm install fails in server/"

**Problem:** Dependencies not installing.

**Solution:**
```bash
cd server
rm -r node_modules package-lock.json
npm install
```

### "Port 4000 already in use"

**Problem:** Another service is running on port 4000.

**Solution:**
Change the port in `server/.env`:
```
PORT=5001
```

Then update the frontend `.env` at the root:
```
VITE_API_BASE=http://localhost:5001
```

And restart both servers.

---

## Quick Commands Reference

**Start both servers together (from project root):**
```bash
npm run dev:all
```
(Requires `concurrently` to be installed — should be in package.json devDependencies)

**Just backend:**
```bash
cd server && npm run dev
```

**Just frontend:**
```bash
npm run dev
```

**Build for production:**
```bash
npm run build
```

---

## Environment Files

- **Frontend:** `.env` at project root
  - `VITE_API_BASE=http://localhost:4000` (where the backend is)

- **Backend:** `server/.env`
  - `DATABASE_URL="file:./dev.db"` (SQLite database)
  - `JWT_SECRET=...` (change to something secure in production)
  - `PORT=4000` (backend port)

---

Done! Now you can sign up, sign in, and see the dashboard. Happy building!
