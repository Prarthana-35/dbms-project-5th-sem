-- Insert sample patients
INSERT INTO patients (patient_id, name, age, gender, diagnosis, tumor_type, tumor_grade, date_diagnosed) VALUES
('BRN001', 'John Smith', 45, 'M', 'Glioblastoma', 'Primary', 'IV', '2023-03-15'),
('BRN002', 'Maria Garcia', 62, 'F', 'Astrocytoma', 'Primary', 'II', '2023-01-20'),
('BRN003', 'Robert Chen', 58, 'M', 'Meningioma', 'Benign', 'I', '2023-05-10'),
('BRN004', 'Sarah Johnson', 35, 'F', 'Glioblastoma', 'Primary', 'IV', '2023-02-28'),
('BRN005', 'James Wilson', 71, 'M', 'Metastatic', 'Secondary', 'N/A', '2023-04-05'),
('BRN006', 'Lisa Brown', 42, 'F', 'Oligodendroglioma', 'Primary', 'II', '2023-03-22'),
('BRN007', 'Michael Davis', 55, 'M', 'Astrocytoma', 'Primary', 'III', '2023-01-15'),
('BRN008', 'Emily Taylor', 38, 'F', 'Pilocytic Astrocytoma', 'Benign', 'I', '2023-06-18'),
('BRN009', 'David Miller', 67, 'M', 'Glioblastoma', 'Primary', 'IV', '2023-02-10'),
('BRN010', 'Jennifer Lee', 49, 'F', 'Meningioma', 'Benign', 'I', '2023-05-30'),
('BRN011', 'Thomas Anderson', 53, 'M', 'Metastatic', 'Secondary', 'N/A', '2023-03-08'),
('BRN012', 'Amanda White', 44, 'F', 'Glioblastoma', 'Primary', 'IV', '2023-04-12'),
('BRN013', 'Christopher Martin', 61, 'M', 'Astrocytoma', 'Primary', 'II', '2023-02-25'),
('BRN014', 'Jessica Thompson', 33, 'F', 'Oligodendroglioma', 'Primary', 'II', '2023-05-05'),
('BRN015', 'Daniel Harris', 59, 'M', 'Meningioma', 'Benign', 'I', '2023-01-30'),
('BRN016', 'Michelle Clark', 47, 'F', 'Glioblastoma', 'Primary', 'IV', '2023-03-18'),
('BRN017', 'Kevin Rodriguez', 52, 'M', 'Astrocytoma', 'Primary', 'III', '2023-04-22'),
('BRN018', 'Nicole Lewis', 41, 'F', 'Pilocytic Astrocytoma', 'Benign', 'I', '2023-06-10'),
('BRN019', 'Matthew Walker', 68, 'M', 'Metastatic', 'Secondary', 'N/A', '2023-02-15'),
('BRN020', 'Samantha Hall', 36, 'F', 'Meningioma', 'Benign', 'I', '2023-05-20');

-- Insert brain scans
INSERT INTO brain_scans (patient_id, scan_date, scan_filename, file_path, modality, quality_score, notes) VALUES
('BRN001', '2023-03-20', 'BRN001_brain_scan.nii', '/scans/BRN001/', 'MRI', 9, 'Initial diagnosis scan'),
('BRN001', '2023-06-15', 'BRN001_followup.nii', '/scans/BRN001/', 'MRI', 8, '3-month followup'),
('BRN002', '2023-01-25', 'BRN002_brain_scan.nii', '/scans/BRN002/', 'MRI', 9, 'Initial scan'),
('BRN003', '2023-05-12', 'BRN003_brain_scan.nii', '/scans/BRN003/', 'MRI', 8, 'Pre-op scan'),
('BRN004', '2023-03-05', 'BRN004_brain_scan.nii', '/scans/BRN004/', 'MRI', 9, 'Diagnosis confirmed'),
('BRN005', '2023-04-10', 'BRN005_brain_scan.nii', '/scans/BRN005/', 'MRI', 7, 'Metastasis evaluation'),
('BRN006', '2023-03-25', 'BRN006_brain_scan.nii', '/scans/BRN006/', 'MRI', 9, 'Initial assessment'),
('BRN007', '2023-01-20', 'BRN007_brain_scan.nii', '/scans/BRN007/', 'MRI', 8, 'Grade III confirmed'),
('BRN008', '2023-06-20', 'BRN008_brain_scan.nii', '/scans/BRN008/', 'MRI', 9, 'Benign tumor identified'),
('BRN009', '2023-02-15', 'BRN009_brain_scan.nii', '/scans/BRN009/', 'MRI', 8, 'GBM diagnosis'),
('BRN010', '2023-06-01', 'BRN010_brain_scan.nii', '/scans/BRN010/', 'MRI', 9, 'Routine scan'),
('BRN011', '2023-03-12', 'BRN011_brain_scan.nii', '/scans/BRN011/', 'MRI', 7, 'Secondary evaluation'),
('BRN012', '2023-04-18', 'BRN012_brain_scan.nii', '/scans/BRN012/', 'MRI', 9, 'GBM confirmed'),
('BRN013', '2023-03-01', 'BRN013_brain_scan.nii', '/scans/BRN013/', 'MRI', 8, 'Grade II identified'),
('BRN014', '2023-05-10', 'BRN014_brain_scan.nii', '/scans/BRN014/', 'MRI', 9, 'Initial assessment'),
('BRN015', '2023-02-05', 'BRN015_brain_scan.nii', '/scans/BRN015/', 'MRI', 8, 'Benign tumor'),
('BRN016', '2023-03-25', 'BRN016_brain_scan.nii', '/scans/BRN016/', 'MRI', 9, 'GBM diagnosis'),
('BRN017', '2023-04-28', 'BRN017_brain_scan.nii', '/scans/BRN017/', 'MRI', 8, 'Grade III confirmed'),
('BRN018', '2023-06-15', 'BRN018_brain_scan.nii', '/scans/BRN018/', 'MRI', 9, 'Benign assessment'),
('BRN019', '2023-02-20', 'BRN019_brain_scan.nii', '/scans/BRN019/', 'MRI', 7, 'Metastasis check'),
('BRN020', '2023-05-25', 'BRN020_brain_scan.nii', '/scans/BRN020/', 'MRI', 9, 'Initial scan');

-- Insert segmentation results
INSERT INTO segmentations (scan_id, model_used, segmentation_filename, confidence_score, total_volume_cm3, processing_time_seconds) VALUES
(1, 'UNet3D_Brain', 'BRN001_segmented.nii', 0.92, 1450.5, 45.2),
(2, 'UNet3D_Brain', 'BRN001_followup_segmented.nii', 0.89, 1460.2, 43.8),
(3, 'UNet3D_Brain', 'BRN002_segmented.nii', 0.94, 1420.8, 47.1),
(4, 'UNet3D_Brain', 'BRN003_segmented.nii', 0.91, 1380.3, 42.5),
(5, 'UNet3D_Brain', 'BRN004_segmented.nii', 0.93, 1360.7, 46.8),
(6, 'UNet3D_Brain', 'BRN005_segmented.nii', 0.88, 1395.2, 44.3),
(7, 'UNet3D_Brain', 'BRN006_segmented.nii', 0.92, 1410.6, 45.9),
(8, 'UNet3D_Brain', 'BRN007_segmented.nii', 0.90, 1425.1, 46.2),
(9, 'UNet3D_Brain', 'BRN008_segmented.nii', 0.93, 1370.8, 43.1),
(10, 'UNet3D_Brain', 'BRN009_segmented.nii', 0.91, 1455.3, 47.5);

-- Insert brain regions
INSERT INTO brain_regions (segmentation_id, region_name, region_volume_cm3, region_color, has_tumor, tumor_volume_cm3) VALUES
-- Patient BRN001 regions
(1, 'Frontal Lobe', 450.2, '#FF6B6B', 1, 45.5),
(1, 'Temporal Lobe', 380.7, '#4ECDC4', 0, 0),
(1, 'Parietal Lobe', 320.1, '#45B7D1', 0, 0),
(1, 'Occipital Lobe', 150.3, '#96CEB4', 0, 0),
(1, 'Cerebellum', 149.2, '#FFEAA7', 0, 0),
-- Patient BRN002 regions
(3, 'Frontal Lobe', 445.8, '#FF6B6B', 1, 28.3),
(3, 'Temporal Lobe', 375.4, '#4ECDC4', 0, 0),
(3, 'Parietal Lobe', 318.9, '#45B7D1', 0, 0),
(3, 'Occipital Lobe', 148.7, '#96CEB4', 0, 0),
(3, 'Cerebellum', 132.0, '#FFEAA7', 0, 0),
-- Patient BRN003 regions
(4, 'Frontal Lobe', 440.1, '#FF6B6B', 0, 0),
(4, 'Temporal Lobe', 365.2, '#4ECDC4', 1, 15.2),
(4, 'Parietal Lobe', 315.7, '#45B7D1', 0, 0),
(4, 'Occipital Lobe', 145.5, '#96CEB4', 0, 0),
(4, 'Cerebellum', 113.8, '#FFEAA7', 0, 0),
-- Patient BRN004 regions
(5, 'Frontal Lobe', 442.3, '#FF6B6B', 1, 52.1),
(5, 'Temporal Lobe', 370.5, '#4ECDC4', 0, 0),
(5, 'Parietal Lobe', 312.4, '#45B7D1', 0, 0),
(5, 'Occipital Lobe', 147.2, '#96CEB4', 0, 0),
(5, 'Cerebellum', 88.3, '#FFEAA7', 0, 0);

-- Insert similarity scores
INSERT INTO similarity_scores (patient_a_id, patient_b_id, similarity_type, overall_similarity, structural_similarity, tumor_similarity) VALUES
('BRN001', 'BRN004', 'both', 0.87, 0.85, 0.92),
('BRN001', 'BRN009', 'both', 0.82, 0.79, 0.88),
('BRN001', 'BRN012', 'both', 0.78, 0.76, 0.83),
('BRN001', 'BRN016', 'both', 0.74, 0.72, 0.79),
('BRN002', 'BRN006', 'both', 0.75, 0.82, 0.71),
('BRN002', 'BRN013', 'both', 0.69, 0.75, 0.65),
('BRN002', 'BRN007', 'both', 0.71, 0.77, 0.68),
('BRN003', 'BRN008', 'structural', 0.88, 0.88, 0.45),
('BRN003', 'BRN010', 'structural', 0.84, 0.84, 0.52),
('BRN003', 'BRN015', 'structural', 0.81, 0.81, 0.48),
('BRN004', 'BRN001', 'both', 0.87, 0.85, 0.92),
('BRN004', 'BRN009', 'both', 0.81, 0.78, 0.86),
('BRN004', 'BRN012', 'both', 0.76, 0.73, 0.82),
('BRN005', 'BRN011', 'both', 0.73, 0.70, 0.77),
('BRN005', 'BRN019', 'both', 0.68, 0.65, 0.72),
('BRN006', 'BRN002', 'both', 0.75, 0.82, 0.71),
('BRN006', 'BRN014', 'both', 0.79, 0.83, 0.76),
('BRN007', 'BRN017', 'both', 0.85, 0.83, 0.88),
('BRN007', 'BRN002', 'both', 0.71, 0.77, 0.68),
('BRN008', 'BRN018', 'structural', 0.86, 0.86, 0.50);

-- Insert case studies
INSERT INTO case_studies (title, description, reference_patient_id, similar_patients_json, findings) VALUES
('Glioblastoma Cases - Frontal Lobe', 'Analysis of similar GBM cases in frontal lobe region', 'BRN001', '["BRN004", "BRN009", "BRN012", "BRN016"]', 'Patients show similar tumor morphology and location in right frontal lobe with comparable edema patterns.'),
('Low Grade Glioma Comparison', 'Comparison of astrocytoma and oligodendroglioma cases', 'BRN002', '["BRN006", "BRN013", "BRN007"]', 'Similar tumor characteristics but different progression patterns observed.'),
('Benign Meningioma Study', 'Analysis of benign meningioma cases with structural similarities', 'BRN003', '["BRN008", "BRN010", "BRN015"]', 'Benign tumors showing similar structural patterns with minimal edema and good prognosis.');
