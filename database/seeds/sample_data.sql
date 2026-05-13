-- Afghan Stack Sample Data
-- For development and testing only

-- ─── Sample Users ─────────────────────────────────────────────────────────────
INSERT INTO users (email, phone_number, hashed_password, role, is_active, is_verified)
VALUES
    ('demo@afghan.gov.af',    '+93700000001', '$2b$12$demo_hash_1', 'citizen',             TRUE, TRUE),
    ('admin@afghan.gov.af',   '+93700000002', '$2b$12$demo_hash_2', 'admin',               TRUE, TRUE),
    ('officer@afghan.gov.af', '+93700000003', '$2b$12$demo_hash_3', 'government_official', TRUE, TRUE)
ON CONFLICT (email) DO NOTHING;

-- ─── Sample Citizens ──────────────────────────────────────────────────────────
INSERT INTO citizens (user_id, first_name, last_name, father_name, tazkira_number, date_of_birth, province, identity_verified)
VALUES
    (1, 'Ahmad',   'Ahmadi',  'Mohammad Ahmadi',  'AF-1234-5678-90', '1990-01-01', 'Kabul',    TRUE),
    (3, 'Fatima',  'Noori',   'Abdullah Noori',   'AF-9876-5432-10', '1992-05-15', 'Herat',    TRUE)
ON CONFLICT (tazkira_number) DO NOTHING;

-- ─── Sample Jobs ──────────────────────────────────────────────────────────────
INSERT INTO jobs (title, description, requirements, job_type, sector, location, salary_range, company_name, is_active)
VALUES
    ('Software Engineer',
     'Build digital government services using React and Python FastAPI.',
     'Bachelor in CS, 2+ years experience, React, Python',
     'full_time', 'government', 'Kabul', '$800-1200/month',
     'Ministry of Information Technology', TRUE),

    ('Data Analyst',
     'Analyze development data to support policy decisions.',
     'Statistics background, Excel, SQL, Python',
     'full_time', 'ngo', 'Kabul', '$1000-1500/month',
     'UNDP Afghanistan', TRUE),

    ('AI Engineer Intern',
     'Work on NLP models for Pashto and Dari languages.',
     'CS student, Python, basic ML knowledge',
     'internship', 'private', 'Kabul', '$300/month',
     'Afghan AI Lab', TRUE),

    ('Frontend Developer',
     'Build modern web applications with Next.js and Tailwind CSS.',
     'React, TypeScript, CSS, 1+ year experience',
     'remote', 'private', 'Remote', '$600-900/month',
     'Afghan Tech Co.', TRUE)
ON CONFLICT DO NOTHING;

-- ─── Sample Education Records ─────────────────────────────────────────────────
INSERT INTO education_records (citizen_id, institution_name, degree_type, field_of_study, graduation_date, gpa, is_verified)
VALUES
    (1, 'Kabul University',    'Bachelor', 'Computer Science', '2019-06-01', '3.8', TRUE),
    (1, 'Kabul High School',   'Diploma',  'Science',          '2015-06-01', '92%', TRUE)
ON CONFLICT DO NOTHING;

-- ─── Sample Health Records ────────────────────────────────────────────────────
INSERT INTO health_records (citizen_id, record_type, title, provider_name, vaccine_name, vaccination_date, is_private)
VALUES
    (1, 'vaccination', 'COVID-19 Dose 1', 'Kabul Health Center', 'COVID-19', '2023-01-15', FALSE),
    (1, 'vaccination', 'COVID-19 Dose 2', 'Kabul Health Center', 'COVID-19', '2023-02-15', FALSE),
    (1, 'vaccination', 'Influenza',       'City Hospital',       'Influenza', '2025-10-01', FALSE)
ON CONFLICT DO NOTHING;

-- ─── Confirmation ─────────────────────────────────────────────────────────────
SELECT 'Sample data loaded successfully!' AS status;
SELECT COUNT(*) AS users_count    FROM users;
SELECT COUNT(*) AS citizens_count FROM citizens;
SELECT COUNT(*) AS jobs_count     FROM jobs;
