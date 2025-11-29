# Backend API Server

Node.js + Express backend for the Brain Scan Analysis System.

## Quick Start

```powershell
# Install dependencies
npm install

# Initialize database with sample data
npm run init-db

# Start server
npm start

# Development mode (auto-restart)
npm run dev
```

Server runs on: http://localhost:5000

## Environment Variables

Edit `.env` file:

```
PORT=5000
DB_PATH=../database/brain_analysis.db
UPLOAD_PATH=../uploads
NODE_ENV=development
```

## API Documentation

Base URL: `http://localhost:5000/api`

### Health Check
```
GET /api/health
```

### Patients
```
GET    /api/patients
GET    /api/patients/:id
POST   /api/patients
PUT    /api/patients/:id
DELETE /api/patients/:id
GET    /api/patients/:id/complete
GET    /api/patients/:id/similar
```

### Scans
```
GET    /api/patients/:id/scans
GET    /api/scans/:id
POST   /api/patients/:id/scans (multipart/form-data)
```

### Segmentations & Regions
```
GET    /api/scans/:id/segmentations
POST   /api/scans/:id/segmentations
GET    /api/segmentations/:id/regions
POST   /api/segmentations/:id/regions
```

### Similarity & Case Studies
```
POST   /api/similarity/calculate
GET    /api/case-studies
GET    /api/case-studies/:id
```

### Statistics
```
GET    /api/stats
```

## File Structure

```
backend/
├── server.js           # Main API server
├── database.js         # Database wrapper
├── init-database.js    # Database initialization
├── package.json        # Dependencies
└── .env               # Environment config
```

## Testing with cURL

```powershell
# Get all patients
curl http://localhost:5000/api/patients

# Get similar patients
curl http://localhost:5000/api/patients/BRN001/similar?limit=5

# Get statistics
curl http://localhost:5000/api/stats
```

## Adding New Routes

1. Open `server.js`
2. Add route handler:
```javascript
app.get('/api/your-endpoint', async (req, res) => {
    try {
        const data = await db.query('SELECT * FROM table');
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
```
