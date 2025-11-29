-- Sample queries for brain scan analysis

-- 1. Get top 5 similar patients for a given patient
SELECT 
    p2.patient_id,
    p2.name,
    p2.age,
    p2.diagnosis,
    s.overall_similarity,
    s.structural_similarity,
    s.tumor_similarity
FROM similarity_scores s
JOIN patients p1 ON s.patient_a_id = p1.patient_id
JOIN patients p2 ON s.patient_b_id = p2.patient_id
WHERE p1.patient_id = 'BRN001' 
    AND s.similarity_type = 'both'
ORDER BY s.overall_similarity DESC
LIMIT 5;

-- 2. Get patient with complete scan and segmentation info
SELECT 
    p.patient_id,
    p.name,
    p.age,
    p.diagnosis,
    p.tumor_type,
    bs.scan_filename,
    bs.scan_date,
    seg.model_used,
    seg.confidence_score,
    seg.total_volume_cm3,
    br.region_name,
    br.region_volume_cm3,
    br.has_tumor,
    br.tumor_volume_cm3
FROM patients p
JOIN brain_scans bs ON p.patient_id = bs.patient_id
JOIN segmentations seg ON bs.id = seg.scan_id
JOIN brain_regions br ON seg.id = br.segmentation_id
WHERE p.patient_id = 'BRN001';

-- 3. Find patients with tumors in specific brain region
SELECT 
    p.patient_id,
    p.name,
    p.diagnosis,
    br.region_name,
    br.tumor_volume_cm3
FROM patients p
JOIN brain_scans bs ON p.patient_id = bs.patient_id
JOIN segmentations seg ON bs.id = seg.scan_id
JOIN brain_regions br ON seg.id = br.segmentation_id
WHERE br.has_tumor = 1 
    AND br.region_name = 'Frontal Lobe'
ORDER BY br.tumor_volume_cm3 DESC;

-- 4. Get case study with similar patients details
SELECT 
    cs.title,
    cs.description,
    cs.findings,
    p_ref.name as reference_patient,
    p_ref.diagnosis,
    json_extract(cs.similar_patients_json, '$[0]') as similar_patient_1,
    json_extract(cs.similar_patients_json, '$[1]') as similar_patient_2,
    json_extract(cs.similar_patients_json, '$[2]') as similar_patient_3
FROM case_studies cs
JOIN patients p_ref ON cs.reference_patient_id = p_ref.patient_id;

-- 5. Get all scans for a patient
SELECT * FROM brain_scans WHERE patient_id = 'BRN001' ORDER BY scan_date DESC;

-- 6. Get patients by diagnosis type
SELECT * FROM patients WHERE diagnosis = 'Glioblastoma' ORDER BY age;

-- 7. Get segmentation statistics
SELECT 
    model_used,
    COUNT(*) as total_segmentations,
    AVG(confidence_score) as avg_confidence,
    AVG(processing_time_seconds) as avg_processing_time
FROM segmentations
GROUP BY model_used;
