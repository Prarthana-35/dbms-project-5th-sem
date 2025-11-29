# 🚀 Setup Instructions - Brain Scan Analysis System

## ⚡ Quick Setup Commands

### Backend Setup

```powershell
# Navigate to backend
cd d:\dbms-mini\backend

# Install all dependencies
npm install

# Initialize database with sample data
npm run init-db
```

### Frontend Setup

```powershell
# Navigate to frontend (from project root)
cd d:\dbms-mini\frontend

# Install all dependencies
npm install
```

---

## 🏃 Running the Application

### **You need 2 terminal windows:**

#### Terminal 1: Backend Server
```powershell
cd d:\dbms-mini\backend
npm start
```

Expected output:
```
✅ Connected to SQLite database
🚀 Brain Scan API server running on http://localhost:5000
📊 Database: d:\dbms-mini\database\brain_analysis.db
📁 Uploads: d:\dbms-mini\uploads
```

#### Terminal 2: Frontend Development Server
```powershell
cd d:\dbms-mini\frontend
npm run dev
```

Expected output:
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

---

## 🌐 Access the Application

Open your browser and navigate to:

**http://localhost:3000**

You should see:
- Dashboard with statistics
- 20 dummy patients
- Charts and visualizations

---

## 📋 Verification Checklist

- [ ] Backend dependencies installed (`node_modules` folder exists in `backend/`)
- [ ] Database initialized (`database/brain_analysis.db` file exists)
- [ ] Frontend dependencies installed (`node_modules` folder exists in `frontend/`)
- [ ] Backend server running on port 5000
- [ ] Frontend dev server running on port 3000
- [ ] Application opens in browser
- [ ] Can view dashboard
- [ ] Can browse patients
- [ ] Can view patient details

---

## 🛠️ Development Commands

### Backend Development (Auto-restart on changes)
```powershell
cd backend
npm run dev
```

### Frontend Development (Already has hot reload)
```powershell
cd frontend
npm run dev
```

### Build Frontend for Production
```powershell
cd frontend
npm run build
```

### Preview Production Build
```powershell
cd frontend
npm run preview
```

### Run Linter
```powershell
cd frontend
npm run lint
```

---

## 🔍 Testing the API

### Using PowerShell (Invoke-WebRequest)
```powershell
# Test health endpoint
Invoke-RestMethod -Uri http://localhost:5000/api/health

# Get all patients
Invoke-RestMethod -Uri http://localhost:5000/api/patients

# Get similar patients
Invoke-RestMethod -Uri "http://localhost:5000/api/patients/BRN001/similar?limit=5"

# Get statistics
Invoke-RestMethod -Uri http://localhost:5000/api/stats
```

### Using curl (if installed)
```powershell
curl http://localhost:5000/api/health
curl http://localhost:5000/api/patients
curl http://localhost:5000/api/patients/BRN001/similar?limit=5
curl http://localhost:5000/api/stats
```

---

## 🛑 Stopping the Servers

In each terminal, press:
```
Ctrl + C
```

---

## 🔧 Troubleshooting

### Issue: Port already in use

**Backend (Port 5000):**
Edit `backend\.env`:
```
PORT=5001
```

Then update `frontend\vite.config.ts`:
```typescript
proxy: {
  '/api': {
    target: 'http://localhost:5001',
  }
}
```

**Frontend (Port 3000):**
Edit `frontend\vite.config.ts`:
```typescript
server: {
  port: 3001,
}
```

### Issue: Module not found

```powershell
# Delete and reinstall (backend)
cd backend
rm -r -Force node_modules
rm package-lock.json
npm install

# Delete and reinstall (frontend)
cd ..\frontend
rm -r -Force node_modules
rm package-lock.json
npm install
```

### Issue: Database not found

```powershell
cd backend
npm run init-db
```

### Issue: TypeScript errors

```powershell
cd frontend
npm run build  # Shows detailed error messages
```

---

## 📦 Project Structure

```
dbms-mini/
├── backend/              # Node.js + Express API
│   ├── server.js        # Main API server
│   ├── database.js      # Database wrapper
│   ├── init-database.js # DB initialization
│   └── package.json     # Dependencies
│
├── frontend/            # React + TypeScript + Vite
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── services/    # API service layer
│   │   └── types/       # TypeScript types
│   ├── vite.config.ts   # Vite configuration
│   └── package.json     # Dependencies
│
├── database/            # SQLite database
│   ├── schema.sql       # Table definitions
│   ├── sample-data.sql  # Dummy data
│   └── brain_analysis.db # Database file
│
├── models/              # ML models (future)
└── uploads/             # Uploaded files
```

---

## 🎯 Next Steps

1. ✅ Run setup commands above
2. ✅ Start both servers
3. ✅ Open http://localhost:3000 in browser
4. ✅ Explore the application
5. 🔜 Add ML models when ready (see `models/` directory)

---

## 📚 Additional Resources

- **Backend API**: All endpoints documented in `backend/server.js`
- **Frontend Components**: See `frontend/src/components/`
- **Database Schema**: See `database/schema.sql`
- **TypeScript Types**: See `frontend/src/types/index.ts`

---

**Your brain scan analysis system is ready to run! 🎉**
