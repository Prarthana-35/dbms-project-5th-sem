# Brain Scan Database

SQLite database for storing patient information, brain scans, segmentations, and similarity scores.

## Files

- `schema.sql` - Database table definitions
- `sample-data.sql` - 20 dummy patients with brain scans
- `queries.sql` - Example SQL queries
- `brain_analysis.db` - SQLite database file (created after init)

## Tables

1. **patients** - Patient demographics and diagnosis
2. **brain_scans** - 3D brain scan metadata
3. **segmentations** - AI segmentation results
4. **brain_regions** - Segmented brain regions
5. **similarity_scores** - Patient similarity calculations
6. **case_studies** - Linked similar patient cases

## Initialization

The database is automatically created when you run:

```powershell
cd backend
npm run init-db
```

## Direct SQL Access

To query the database directly:

```powershell
# Install sqlite3 CLI (if needed)
# Then:
cd database
sqlite3 brain_analysis.db

# In SQLite prompt:
.tables                    # List all tables
.schema patients          # Show table structure
SELECT * FROM patients;   # Query patients

# Exit SQLite
.quit
```

## Sample Queries

See `queries.sql` for examples:

1. Get top 5 similar patients
2. Get patient with complete scan info
3. Find patients with tumors in specific region
4. Get case studies with similar patients

## Database Size

- **Schema**: 6 tables with foreign key relationships
- **Sample Data**: 20 patients, 21 scans, 10 segmentations, 20+ similarity scores
- **File Size**: ~100 KB (will grow with real data)

## Backup Database

```powershell
# Backup
cp brain_analysis.db brain_analysis.backup.db

# Restore
cp brain_analysis.backup.db brain_analysis.db
```

## Reset Database

To start fresh:

```powershell
rm brain_analysis.db
cd ../backend
npm run init-db
```
