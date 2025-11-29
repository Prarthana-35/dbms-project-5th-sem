const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '../database/brain_analysis.db');
const schemaPath = path.join(__dirname, '../database/schema.sql');
const dataPath = path.join(__dirname, '../database/sample-data.sql');

const dbDir = path.dirname(dbPath);
if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
}

const schemaSQL = fs.readFileSync(schemaPath, 'utf8');
const dataSQL = fs.readFileSync(dataPath, 'utf8');

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database:', err);
        process.exit(1);
    } else {
        console.log('Connected to SQLite database');
        initializeDatabase();
    }
});

function initializeDatabase() {
    db.exec(schemaSQL, (err) => {
        if (err) {
            console.error('Error creating tables:', err);
            db.close();
            return;
        }
        
        console.log('Tables created successfully!');
        
        db.exec(dataSQL, (err) => {
            if (err) {
                console.error('Error inserting data:', err);
                db.close();
                return;
            }
            testQueries();
        });
    });
}
function testQueries() {
    console.log('\n--- Testing Queries ---\n');
    db.get('SELECT COUNT(*) as count FROM patients', (err, row) => {
        if (err) {
            console.error('Query error:', err);
        } else {
            console.log(`Total patients in database: ${row.count}`);
        }
    });
    db.all(`
        SELECT 
            p2.patient_id,
            p2.name,
            p2.diagnosis,
            s.overall_similarity
        FROM similarity_scores s
        JOIN patients p1 ON s.patient_a_id = p1.patient_id
        JOIN patients p2 ON s.patient_b_id = p2.patient_id
        WHERE p1.patient_id = 'BRN001' 
            AND s.similarity_type = 'both'
        ORDER BY s.overall_similarity DESC
        LIMIT 3
    `, (err, rows) => {
        if (err) {
            console.error('Query error:', err);
        } else {
            console.log('\nTop 3 similar patients to BRN001:');
            rows.forEach(row => {
                console.log(`   - ${row.patient_id}: ${row.name} (${row.diagnosis}) - Similarity: ${(row.overall_similarity * 100).toFixed(1)}%`);
            });
        }
        db.close((err) => {
            if (err) {
                console.error('Error closing database:', err);
            }
        });
    });
}
