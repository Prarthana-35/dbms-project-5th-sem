const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const db = require('./database');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const uploadDir = path.join(__dirname, '../uploads/scans');
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }
        cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});
const upload = multer({ 
    storage: storage,
    fileFilter: (req, file, cb) => {
        const allowedExtensions = ['.nii', '.gz', '.dcm', '.nrrd'];
        const ext = path.extname(file.originalname).toLowerCase();
        if (allowedExtensions.includes(ext) || file.originalname.endsWith('.nii.gz')) {
            cb(null, true);
        } else {
            cb(new Error('Invalid file type. Only .nii, .nii.gz, .dcm, .nrrd files are allowed.'));
        }
    }
});


app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'Brain Scan API is running' });
});


app.get('/api/patients', async (req, res) => {
    try {
        const { diagnosis, minAge, maxAge, gender, tumorType } = req.query;
        
        let query = 'SELECT * FROM patients WHERE 1=1';
        const params = [];
        
        if (diagnosis) {
            query += ' AND diagnosis = ?';
            params.push(diagnosis);
        }
        if (minAge) {
            query += ' AND age >= ?';
            params.push(minAge);
        }
        if (maxAge) {
            query += ' AND age <= ?';
            params.push(maxAge);
        }
        if (gender) {
            query += ' AND gender = ?';
            params.push(gender);
        }
        if (tumorType) {
            query += ' AND tumor_type = ?';
            params.push(tumorType);
        }
        
        query += ' ORDER BY created_at DESC';
        
        const patients = await db.query(query, params);
        res.json(patients);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/patients/:id', async (req, res) => {
    try {
        const patient = await db.get(
            'SELECT * FROM patients WHERE patient_id = ?',
            [req.params.id]
        );
        
        if (!patient) {
            return res.status(404).json({ error: 'Patient not found' });
        }
        
        res.json(patient);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/patients', async (req, res) => {
    try {
        const { patient_id, name, age, gender, diagnosis, tumor_type, tumor_grade, date_diagnosed } = req.body;
        
        const result = await db.run(
            `INSERT INTO patients (patient_id, name, age, gender, diagnosis, tumor_type, tumor_grade, date_diagnosed)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [patient_id, name, age, gender, diagnosis, tumor_type, tumor_grade, date_diagnosed]
        );
        
        res.status(201).json({ 
            message: 'Patient created successfully',
            patient_id: patient_id
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.put('/api/patients/:id', async (req, res) => {
    try {
        const { name, age, gender, diagnosis, tumor_type, tumor_grade, date_diagnosed } = req.body;
        
        const result = await db.run(
            `UPDATE patients 
             SET name = ?, age = ?, gender = ?, diagnosis = ?, tumor_type = ?, tumor_grade = ?, date_diagnosed = ?
             WHERE patient_id = ?`,
            [name, age, gender, diagnosis, tumor_type, tumor_grade, date_diagnosed, req.params.id]
        );
        
        if (result.changes === 0) {
            return res.status(404).json({ error: 'Patient not found' });
        }
        
        res.json({ message: 'Patient updated successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.delete('/api/patients/:id', async (req, res) => {
    try {
        const result = await db.run('DELETE FROM patients WHERE patient_id = ?', [req.params.id]);
        
        if (result.changes === 0) {
            return res.status(404).json({ error: 'Patient not found' });
        }
        
        res.json({ message: 'Patient deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
app.get('/api/patients/:id/scans', async (req, res) => {
    try {
        const scans = await db.query(
            'SELECT * FROM brain_scans WHERE patient_id = ? ORDER BY scan_date DESC',
            [req.params.id]
        );
        res.json(scans);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/patients/:id/scans', upload.single('scanFile'), async (req, res) => {
    try {
        const { patient_id } = req.params;
        const { scan_date, modality, quality_score, notes } = req.body;
        
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }
        
        const scan_filename = req.file.filename;
        const file_path = `/scans/${patient_id}/`;
        
        const result = await db.run(
            `INSERT INTO brain_scans (patient_id, scan_date, scan_filename, file_path, modality, quality_score, notes)
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [patient_id, scan_date, scan_filename, file_path, modality, quality_score, notes]
        );
        
        res.status(201).json({
            message: 'Scan uploaded successfully',
            scan_id: result.id,
            filename: scan_filename
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/scans/:id', async (req, res) => {
    try {
        const scan = await db.get('SELECT * FROM brain_scans WHERE id = ?', [req.params.id]);
        
        if (!scan) {
            return res.status(404).json({ error: 'Scan not found' });
        }
        
        res.json(scan);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


app.get('/api/scans/:id/segmentations', async (req, res) => {
    try {
        const segmentations = await db.query(
            'SELECT * FROM segmentations WHERE scan_id = ? ORDER BY created_at DESC',
            [req.params.id]
        );
        res.json(segmentations);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/scans/:id/segmentations', async (req, res) => {
    try {
        const { scan_id } = req.params;
        const { model_used, segmentation_filename, confidence_score, total_volume_cm3, processing_time_seconds } = req.body;
        
        const result = await db.run(
            `INSERT INTO segmentations (scan_id, model_used, segmentation_filename, confidence_score, total_volume_cm3, processing_time_seconds)
             VALUES (?, ?, ?, ?, ?, ?)`,
            [scan_id, model_used, segmentation_filename, confidence_score, total_volume_cm3, processing_time_seconds]
        );
        
        res.status(201).json({
            message: 'Segmentation created successfully',
            segmentation_id: result.id
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/segmentations/:id/regions', async (req, res) => {
    try {
        const regions = await db.query(
            'SELECT * FROM brain_regions WHERE segmentation_id = ?',
            [req.params.id]
        );
        res.json(regions);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/segmentations/:id/regions', async (req, res) => {
    try {
        const { segmentation_id } = req.params;
        const { region_name, region_volume_cm3, region_color, coordinates_json, has_tumor, tumor_volume_cm3 } = req.body;
        
        const result = await db.run(
            `INSERT INTO brain_regions (segmentation_id, region_name, region_volume_cm3, region_color, coordinates_json, has_tumor, tumor_volume_cm3)
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [segmentation_id, region_name, region_volume_cm3, region_color, coordinates_json, has_tumor || 0, tumor_volume_cm3 || 0]
        );
        
        res.status(201).json({
            message: 'Brain region created successfully',
            region_id: result.id
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
app.get('/api/segmentations/:id/complete', async (req, res) => {
    try {
        const segmentation = await db.get(
            'SELECT * FROM segmentations WHERE id = ?',
            [req.params.id]
        );
        
        if (!segmentation) {
            return res.status(404).json({ error: 'Segmentation not found' });
        }
        
        const regions = await db.query(
            'SELECT * FROM brain_regions WHERE segmentation_id = ? ORDER BY region_volume_cm3 DESC',
            [req.params.id]
        );
        
        res.json({
            ...segmentation,
            regions
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/scans/:id/complete', async (req, res) => {
    try {
        const scan = await db.get(
            'SELECT * FROM brain_scans WHERE id = ?',
            [req.params.id]
        );
        
        if (!scan) {
            return res.status(404).json({ error: 'Scan not found' });
        }
        
        const segmentations = await db.query(
            'SELECT * FROM segmentations WHERE scan_id = ? ORDER BY created_at DESC',
            [req.params.id]
        );
     
        for (let seg of segmentations) {
            const regions = await db.query(
                'SELECT * FROM brain_regions WHERE segmentation_id = ? ORDER BY region_volume_cm3 DESC',
                [seg.id]
            );
            seg.regions = regions;
        }
        
        res.json({
            ...scan,
            segmentations
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/patients/:id/similar', async (req, res) => {
    try {
        const { id } = req.params;
        const { limit = 5, similarity_type = 'both' } = req.query;
        
        const similarPatients = await db.query(`
            SELECT 
                p2.patient_id,
                p2.name,
                p2.age,
                p2.gender,
                p2.diagnosis,
                p2.tumor_type,
                p2.tumor_grade,
                s.overall_similarity,
                s.structural_similarity,
                s.tumor_similarity,
                s.similarity_type
            FROM similarity_scores s
            JOIN patients p1 ON s.patient_a_id = p1.patient_id
            JOIN patients p2 ON s.patient_b_id = p2.patient_id
            WHERE p1.patient_id = ? 
                AND (s.similarity_type = ? OR ? = 'all')
            ORDER BY s.overall_similarity DESC
            LIMIT ?
        `, [id, similarity_type, similarity_type, parseInt(limit)]);
        
        res.json(similarPatients);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/similarity/calculate', async (req, res) => {
    try {
        const { patient_a_id, patient_b_id, similarity_type, overall_similarity, structural_similarity, tumor_similarity, region_similarities_json } = req.body;
        
        const result = await db.run(
            `INSERT OR REPLACE INTO similarity_scores 
             (patient_a_id, patient_b_id, similarity_type, overall_similarity, structural_similarity, tumor_similarity, region_similarities_json)
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [patient_a_id, patient_b_id, similarity_type, overall_similarity, structural_similarity, tumor_similarity, region_similarities_json]
        );
        
        res.status(201).json({
            message: 'Similarity score saved successfully',
            id: result.id
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/case-studies', async (req, res) => {
    try {
        const caseStudies = await db.query(`
            SELECT 
                cs.*,
                p.name as reference_patient_name,
                p.diagnosis
            FROM case_studies cs
            JOIN patients p ON cs.reference_patient_id = p.patient_id
            ORDER BY cs.created_at DESC
        `);
        res.json(caseStudies);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/case-studies/:id', async (req, res) => {
    try {
        const caseStudy = await db.get(
            'SELECT * FROM case_studies WHERE id = ?',
            [req.params.id]
        );
        
        if (!caseStudy) {
            return res.status(404).json({ error: 'Case study not found' });
        }
        
        res.json(caseStudy);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// (patient + scans + segmentations + regions)
app.get('/api/patients/:id/complete', async (req, res) => {
    try {
        const patient = await db.get(
            'SELECT * FROM patients WHERE patient_id = ?',
            [req.params.id]
        );
        
        if (!patient) {
            return res.status(404).json({ error: 'Patient not found' });
        }
        
        const scans = await db.query(
            'SELECT * FROM brain_scans WHERE patient_id = ? ORDER BY scan_date DESC',
            [req.params.id]
        );
        for (let scan of scans) {
            const segmentations = await db.query(
                'SELECT * FROM segmentations WHERE scan_id = ?',
                [scan.id]
            );
            
            for (let seg of segmentations) {
                const regions = await db.query(
                    'SELECT * FROM brain_regions WHERE segmentation_id = ?',
                    [seg.id]
                );
                seg.regions = regions;
            }
            
            scan.segmentations = segmentations;
        }
        res.json({
            patient,
            scans
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/stats', async (req, res) => {
    try {
        const totalPatients = await db.get('SELECT COUNT(*) as count FROM patients');
        const totalScans = await db.get('SELECT COUNT(*) as count FROM brain_scans');
        const totalSegmentations = await db.get('SELECT COUNT(*) as count FROM segmentations');
        
        const diagnosisStats = await db.query(`
            SELECT diagnosis, COUNT(*) as count 
            FROM patients 
            GROUP BY diagnosis 
            ORDER BY count DESC
        `);
        
        const tumorTypeStats = await db.query(`
            SELECT tumor_type, COUNT(*) as count 
            FROM patients 
            WHERE tumor_type IS NOT NULL
            GROUP BY tumor_type 
            ORDER BY count DESC
        `);
        
        res.json({
            totalPatients: totalPatients.count,
            totalScans: totalScans.count,
            totalSegmentations: totalSegmentations.count,
            diagnosisStats,
            tumorTypeStats
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
});

app.listen(PORT, () => {
    console.log(`Brain Scan API server running on http://localhost:${PORT}`);
    console.log(`Database: ${path.join(__dirname, '../database/brain_analysis.db')}`);
    console.log(`Uploads: ${path.join(__dirname, '../uploads')}`);
});