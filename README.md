# Jharkhand Tourism

An AI-enabled tourism platform for discovering destinations in Jharkhand, planning itineraries, and sharing feedback.

## Requirements

- Node.js and npm
- MongoDB (MongoDB Atlas or a local MongoDB instance)
- A Google AI API key for AI-powered features (optional)

## Local development

### 1. Configure the backend

Create `backend/.env` with your own values:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>/<database>
PORT=3001
JWT_SECRET=<a-long-random-secret>
GOOGLE_API_KEY=<your-google-ai-api-key>
```

`GOOGLE_API_KEY` is optional; AI-powered features will be unavailable without it. Keep `.env` private and never commit real credentials. If your MongoDB password contains reserved URL characters, URL-encode them in the connection string.

### 2. Install dependencies

Run these commands from the repository root:

```powershell
Set-Location backend
npm install

Set-Location ..\frontend
npm install
```

### 3. Start the application

Run the backend and frontend in separate terminals.

Backend:

```powershell
Set-Location backend
npm start
```

Frontend:

```powershell
Set-Location frontend
npm run dev
```

Open <http://localhost:8080>. The Vite development server proxies API requests to the backend on port `3001`.

Check the backend and database connection at <http://localhost:3001/health>. The response should show `"database":"connected"` before using database-backed features such as signup, destinations, and feedback.

### Optional: seed sample destinations

After installing backend dependencies and configuring `backend/.env`, run this from the repository root:

```powershell
node seedSpots.js
```

The script inserts four sample destinations. Running it again inserts duplicates.

## Production build

From the repository root:

```powershell
npm run build
```

For deployment setup, see [RENDER_DEPLOYMENT.md](./RENDER_DEPLOYMENT.md).
