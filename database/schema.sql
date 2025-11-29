-- Main patients table
CREATE TABLE patients (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    patient_id TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    age INTEGER,
    gender TEXT CHECK(gender IN ('M', 'F', 'Other')),
    diagnosis TEXT,
    tumor_type TEXT,
    tumor_grade TEXT,
    date_diagnosed TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Brain scans table with 3D file references
CREATE TABLE brain_scans (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    patient_id TEXT NOT NULL,
    scan_date TEXT NOT NULL,
    scan_filename TEXT NOT NULL,
    file_path TEXT NOT NULL,
    modality TEXT DEFAULT 'MRI',
    quality_score INTEGER CHECK(quality_score >= 1 AND quality_score <= 10),
    notes TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES patients(patient_id)
);

-- Brain segmentation results
CREATE TABLE segmentations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    scan_id INTEGER NOT NULL,
    model_used TEXT NOT NULL,
    segmentation_filename TEXT NOT NULL,
    confidence_score REAL CHECK(confidence_score >= 0 AND confidence_score <= 1),
    total_volume_cm3 REAL,
    processing_time_seconds REAL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (scan_id) REFERENCES brain_scans(id)
);

-- Brain regions/parts segmented
CREATE TABLE brain_regions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    segmentation_id INTEGER NOT NULL,
    region_name TEXT NOT NULL,
    region_volume_cm3 REAL,
    region_color TEXT,
    coordinates_json TEXT,
    has_tumor INTEGER DEFAULT 0,
    tumor_volume_cm3 REAL DEFAULT 0,
    FOREIGN KEY (segmentation_id) REFERENCES segmentations(id)
);

-- Similarity scores between patients
CREATE TABLE similarity_scores (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    patient_a_id TEXT NOT NULL,
    patient_b_id TEXT NOT NULL,
    similarity_type TEXT NOT NULL,
    overall_similarity REAL CHECK(overall_similarity >= 0 AND overall_similarity <= 1),
    structural_similarity REAL,
    tumor_similarity REAL,
    region_similarities_json TEXT,
    calculated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_a_id) REFERENCES patients(patient_id),
    FOREIGN KEY (patient_b_id) REFERENCES patients(patient_id),
    UNIQUE(patient_a_id, patient_b_id, similarity_type)
);

-- Case studies linking similar patients
CREATE TABLE case_studies (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    reference_patient_id TEXT NOT NULL,
    similar_patients_json TEXT,
    findings TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (reference_patient_id) REFERENCES patients(patient_id)
);
