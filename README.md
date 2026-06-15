# SkyFlix FEDF Project

## What was fixed

- Fixed backend crash caused by wrong import paths (`./routes/itemRoutes` and `../models/Item` now exist).
- Fixed broken React file where the footer was outside the `Home` component after `export default`.
- Added real login/signup form handling with redirect to `/dashboard`.
- Added protected dashboard and category pages so pages open after login.
- Added frontend API helper using `VITE_API_BASE_URL`.
- Added backend health route: `http://localhost:5000/api/health`.
- Added MongoDB error handling and clear messages for wrong/missing Atlas connection strings.
- Added fallback demo items, so the frontend still opens even when MongoDB is not connected.
- Added MongoDB seed script for demo catalogue data.

## Run frontend

```bash
npm install
npm run dev
```

Open the Vite URL, usually:

```text
http://localhost:5173
```

## Run backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Edit `backend/.env` and put your real MongoDB connection string:

```env
MONGO_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/skyflix?retryWrites=true&w=majority
PORT=5000
CLIENT_URL=http://localhost:5173
```

## Add demo data to MongoDB

After MongoDB connects successfully:

```bash
cd backend
npm run seed
```

## MongoDB Atlas checklist

1. Use the database user's password, not your Gmail/GitHub password.
2. Replace special characters in the password if needed. Example: `@` becomes `%40`.
3. In Atlas, go to Network Access and add your current IP address.
4. Make sure the database user has read/write access.
5. Restart backend after changing `.env`.

## Test links

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`
- Backend health: `http://localhost:5000/api/health`
- Items API: `http://localhost:5000/api/items`
