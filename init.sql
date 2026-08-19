-- Create students table
CREATE TABLE IF NOT EXISTS students (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    roll_number VARCHAR(20) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create attendance table
CREATE TABLE IF NOT EXISTS attendance (
    id SERIAL PRIMARY KEY,
    student_id INTEGER REFERENCES students(id) ON DELETE CASCADE,
    date DATE NOT NULL,
    status VARCHAR(10) NOT NULL CHECK (status IN ('present', 'absent')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(student_id, date)
);

-- Pre-fill students table
INSERT INTO students (name, roll_number) VALUES
    ('Aarav Sharma', 'STU001'),
    ('Vivaan Patel', 'STU002'),
    ('Aditya Kumar', 'STU003'),
    ('Arjun Singh', 'STU004'),
    ('Sai Reddy', 'STU005'),
    ('Rohan Gupta', 'STU006'),
    ('Vihaan Joshi', 'STU007'),
    ('Kabir Verma', 'STU008'),
    ('Arnav Nair', 'STU009'),
    ('Reyansh Mishra', 'STU010'),
    ('Priya Sharma', 'STU011'),
    ('Ananya Patel', 'STU012'),
    ('Diya Singh', 'STU013'),
    ('Myra Kumar', 'STU014'),
    ('Sara Reddy', 'STU015');

-- Pre-fill attendance for demo (past 5 days)
-- Day 1: 5 days ago
INSERT INTO attendance (student_id, date, status) VALUES
    (1, CURRENT_DATE - 5, 'present'),
    (2, CURRENT_DATE - 5, 'present'),
    (3, CURRENT_DATE - 5, 'absent'),
    (4, CURRENT_DATE - 5, 'present'),
    (5, CURRENT_DATE - 5, 'present'),
    (6, CURRENT_DATE - 5, 'present'),
    (7, CURRENT_DATE - 5, 'absent'),
    (8, CURRENT_DATE - 5, 'present'),
    (9, CURRENT_DATE - 5, 'present'),
    (10, CURRENT_DATE - 5, 'present'),
    (11, CURRENT_DATE - 5, 'present'),
    (12, CURRENT_DATE - 5, 'present'),
    (13, CURRENT_DATE - 5, 'absent'),
    (14, CURRENT_DATE - 5, 'present'),
    (15, CURRENT_DATE - 5, 'present');

-- Day 2: 4 days ago
INSERT INTO attendance (student_id, date, status) VALUES
    (1, CURRENT_DATE - 4, 'present'),
    (2, CURRENT_DATE - 4, 'absent'),
    (3, CURRENT_DATE - 4, 'present'),
    (4, CURRENT_DATE - 4, 'present'),
    (5, CURRENT_DATE - 4, 'absent'),
    (6, CURRENT_DATE - 4, 'present'),
    (7, CURRENT_DATE - 4, 'present'),
    (8, CURRENT_DATE - 4, 'present'),
    (9, CURRENT_DATE - 4, 'absent'),
    (10, CURRENT_DATE - 4, 'present'),
    (11, CURRENT_DATE - 4, 'present'),
    (12, CURRENT_DATE - 4, 'present'),
    (13, CURRENT_DATE - 4, 'present'),
    (14, CURRENT_DATE - 4, 'absent'),
    (15, CURRENT_DATE - 4, 'present');

-- Day 3: 3 days ago (partial - some students missing)
INSERT INTO attendance (student_id, date, status) VALUES
    (1, CURRENT_DATE - 3, 'present'),
    (2, CURRENT_DATE - 3, 'present'),
    (3, CURRENT_DATE - 3, 'present'),
    (4, CURRENT_DATE - 3, 'absent'),
    (5, CURRENT_DATE - 3, 'present'),
    (6, CURRENT_DATE - 3, 'present'),
    (7, CURRENT_DATE - 3, 'present'),
    (8, CURRENT_DATE - 3, 'absent'),
    (9, CURRENT_DATE - 3, 'present'),
    (10, CURRENT_DATE - 3, 'present');
-- Students 11-15 have no records for this day (Not Marked)

-- Day 4: 2 days ago
INSERT INTO attendance (student_id, date, status) VALUES
    (1, CURRENT_DATE - 2, 'present'),
    (2, CURRENT_DATE - 2, 'present'),
    (3, CURRENT_DATE - 2, 'present'),
    (4, CURRENT_DATE - 2, 'present'),
    (5, CURRENT_DATE - 2, 'present'),
    (6, CURRENT_DATE - 2, 'absent'),
    (7, CURRENT_DATE - 2, 'present'),
    (8, CURRENT_DATE - 2, 'present'),
    (9, CURRENT_DATE - 2, 'present'),
    (10, CURRENT_DATE - 2, 'absent'),
    (11, CURRENT_DATE - 2, 'present'),
    (12, CURRENT_DATE - 2, 'present'),
    (13, CURRENT_DATE - 2, 'present'),
    (14, CURRENT_DATE - 2, 'present'),
    (15, CURRENT_DATE - 2, 'absent');

-- Day 5: Yesterday
INSERT INTO attendance (student_id, date, status) VALUES
    (1, CURRENT_DATE - 1, 'present'),
    (2, CURRENT_DATE - 1, 'present'),
    (3, CURRENT_DATE - 1, 'absent'),
    (4, CURRENT_DATE - 1, 'present'),
    (5, CURRENT_DATE - 1, 'present'),
    (6, CURRENT_DATE - 1, 'present'),
    (7, CURRENT_DATE - 1, 'present'),
    (8, CURRENT_DATE - 1, 'present'),
    (9, CURRENT_DATE - 1, 'present'),
    (10, CURRENT_DATE - 1, 'present'),
    (11, CURRENT_DATE - 1, 'present'),
    (12, CURRENT_DATE - 1, 'absent'),
    (13, CURRENT_DATE - 1, 'present'),
    (14, CURRENT_DATE - 1, 'present'),
    (15, CURRENT_DATE - 1, 'present');
