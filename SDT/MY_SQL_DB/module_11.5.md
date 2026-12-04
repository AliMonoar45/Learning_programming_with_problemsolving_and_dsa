# Module 11.5 Assignment: Entity Attributes, Python vs MySQL Workbench & School Attendance System

---

## Question 1: What are the Types of Entity Attributes?

### 1.1 What is an Entity and an Attribute?
- **Entity**: A real-world object, concept, or thing that has an independent existence and about which data is stored (e.g., `Student`, `Employee`, `Course`).
- **Attribute**: A property, characteristic, or descriptor that defines and describes an entity (e.g., a `Student` entity has attributes like `student_id`, `name`, `date_of_birth`, `email`).

In Entity-Relationship (ER) modeling, attributes are categorized based on their structure, values, and how they are stored or calculated:

```
                          +------------------------+
                          |   Entity Attributes    |
                          +------------------------+
                                      |
         +----------------------------+----------------------------+
         |                            |                            |
  [Divisibility]               [Number of Values]            [Storage / Source]
  - Simple (Atomic)            - Single-Valued               - Stored
  - Composite                  - Multi-Valued                - Derived
         |                            |
         +----------------------------+
                      |
                [Uniqueness]
                - Key Attribute
                - Non-Key Attribute
```

---

### 1.2 Detailed Classification of Attributes

#### 1. Simple (Atomic) Attribute
- **Definition**: An attribute that cannot be divided into smaller sub-components. It holds a single, atomic value.
- **Examples**:
  - `roll_number` (e.g., `101`)
  - `salary` (e.g., `55000.00`)
  - `gender` (e.g., `'Male'`, `'Female'`)
  - `age` (e.g., `21`)
- **ER Notation**: Represented as a standard single oval/ellipse.

---

#### 2. Composite Attribute
- **Definition**: An attribute that can be subdivided into two or more smaller, meaningful sub-attributes.
- **Why it is used**: Provides flexibility; you can query the whole attribute or its individual parts.
- **Examples**:
  - `Name` $\rightarrow$ can be divided into `first_name`, `middle_name`, `last_name`.
  - `Address` $\rightarrow$ can be divided into `street_address`, `city`, `state`, `postal_code`, `country`.
- **ER Notation**: Represented as an ellipse connected to smaller secondary ellipses branching out from it.

---

#### 3. Single-Valued Attribute
- **Definition**: An attribute that holds **only one single value** for a particular entity instance at any given time.
- **Examples**:
  - `national_id_number` (A person has only one National ID).
  - `date_of_birth` (A person is born on one specific date).
  - `student_id` (Unique ID assigned to one student).
- **ER Notation**: Represented as a standard single ellipse.

---

#### 4. Multi-Valued Attribute
- **Definition**: An attribute that can hold **more than one value** (a list or set of values) for the same entity instance.
- **Examples**:
  - `phone_numbers` (A person may have a home phone, work phone, and personal mobile number).
  - `email_addresses` (A user may have personal and corporate emails).
  - `skills` (A software engineer may possess `['Python', 'MySQL', 'Docker']`).
- **Relational DB Rule**: In RDBMS (1st Normal Form), multi-valued attributes cannot be stored as comma-separated values in a single cell; they are broken into a separate child table.
- **ER Notation**: Represented as a **double ellipse** (an oval inside another oval).

---

#### 5. Stored Attribute
- **Definition**: An attribute whose value is physically stored in the database disk storage because it cannot be computed from other attributes.
- **Examples**:
  - `date_of_birth` (Cannot be calculated from any other field; must be supplied and stored).
  - `admission_date`.
- **ER Notation**: Standard single ellipse.

---

#### 6. Derived (Computed) Attribute
- **Definition**: An attribute whose value is **not physically stored** in the database table, but is dynamically calculated/derived from other stored attributes or system values (e.g., current date/time).
- **Examples**:
  - `Age` $\rightarrow$ Derived dynamically from the stored `date_of_birth` and `CURRENT_DATE()`:
    $$\text{Age} = \text{YEAR}(\text{CURRENT\_DATE}) - \text{YEAR}(\text{date\_of\_birth})$$
  - `total_price` $\rightarrow$ Derived from $(\text{quantity} \times \text{unit\_price}) - \text{discount}$.
  - `experience_years` $\rightarrow$ Derived from `joining_date` and today's date.
- **ER Notation**: Represented as a **dashed ellipse** (dotted oval).

---

#### 7. Key Attribute
- **Definition**: An attribute that uniquely identifies each individual entity instance within an entity set. No two instances can share the same key value.
- **Examples**:
  - `student_id`, `nid_number`, `passport_number`, `order_id`.
- **ER Notation**: Represented as an ellipse with the attribute name **underlined** (e.g., <u>`student_id`</u>).

---

#### 8. Complex Attribute
- **Definition**: An attribute formed by nesting composite and multi-valued attributes together.
- **Example**:
  - An entity `Person` having `past_addresses` (multi-valued), where each address consists of `street`, `city`, and `zip_code` (composite).

---

### 1.3 Summary Comparison Table of Attribute Types

| Attribute Type | Description | Key Characteristic | Real-World Example | ER Symbol |
| :--- | :--- | :--- | :--- | :--- |
| **Simple** | Cannot be divided into parts. | Atomic value | `salary`, `gender` | Standard Ellipse |
| **Composite** | Composed of multiple sub-parts. | Divisible into sub-fields | `Name (First, Last)`, `Address` | Branched Ellipses |
| **Single-Valued** | Exactly one value per record. | Unique per instance | `date_of_birth`, `NID` | Standard Ellipse |
| **Multi-Valued** | Multiple values per record. | List or array of values | `phone_numbers`, `skills` | **Double Ellipse** |
| **Stored** | Saved permanently on disk. | Base physical data | `date_of_birth`, `joining_date` | Standard Ellipse |
| **Derived** | Computed on the fly. | Virtual / dynamic | `age`, `total_price`, `tenure` | **Dashed Ellipse** |
| **Key** | Uniquely identifies entity. | No duplicates, not null | `student_id`, `ssn` | **Underlined text** in Ellipse |

---

## Question 2: What is the Main Difference Between Executing SQL Queries Using Python vs. MySQL Workbench?

Executing SQL queries using **Python** (via database connectors like `mysql-connector-python`, `PyMySQL`, or `SQLAlchemy`) and executing them inside **MySQL Workbench** serve fundamentally different purposes in software development and database administration.

```
+------------------------------------+          +------------------------------------+
|          PYTHON SCRIPT             |          |          MYSQL WORKBENCH           |
| (Application Layer / Automation)   |          | (Visual IDE / Administration)      |
+------------------------------------+          +------------------------------------+
                  |                                                |
        [DB-API / Connector]                              [Visual GUI / Direct TCP]
                  |                                                |
                  v                                                v
+------------------------------------------------------------------------------------+
|                                 MYSQL SERVER (Engine)                              |
+------------------------------------------------------------------------------------+
```

---

### 2.1 Detailed Comparison

| Comparison Dimension | Executing SQL in Python | Executing SQL in MySQL Workbench |
| :--- | :--- | :--- |
| **Core Nature & Purpose** | **Programmatic & Automated**: Used inside backend web servers, API endpoints, microservices, data pipelines, and scheduled cron jobs. | **Interactive & Manual**: A graphical desktop IDE used by DBAs and developers for schema design, visual querying, server monitoring, and ad-hoc debugging. |
| **Connection & Communication** | Connects via programming libraries implementing Python DB-API (e.g., `mysql-connector-python`, `PyMySQL`, `psycopg2`). | Connects natively over direct TCP/IP port `3306` with visual credential management. |
| **Query Flexibility** | **Dynamic**: SQL queries are constructed dynamically using variables, loops, conditional statements, and ORMs. | **Static / Manual**: Queries are manually typed, edited, and executed via toolbar buttons or keyboard shortcuts. |
| **SQL Injection Security** | Provides **Parameterized Queries** (`%s` placeholders with bound tuples) to mathematically prevent SQL Injection attacks. | Queries are written directly; parameterization is not typical for everyday manual scripting. |
| **Transaction Management** | **Manual Commit**: By default, transactions in Python DB-API must be committed explicitly using `connection.commit()`. Uncommitted changes roll back on script exit! | **Auto-Commit**: By default, MySQL Workbench operates in Auto-Commit mode unless an explicit `START TRANSACTION;` block is run. |
| **Data Output & Consumption** | Returned as native Python objects (`tuples`, `dictionaries`, or `Pandas DataFrames`) ready for computational algorithms, APIs, or ML models. | Rendered visually in a tabular **Result Grid** for human visual inspection, filtering, and manual CSV export. |
| **Error Handling** | Caught programmatically using `try...except mysql.connector.Error` blocks, enabling automated retries, logging, or HTTP error responses. | Displayed visually in the bottom **Action Output log** with a red cross icon and error code for human inspection. |
| **Automation & Scheduling** | Fully headless; can run on remote Linux servers without any graphical interface. | Requires a human operator and an active desktop GUI environment. |

---

### 2.2 Concrete Code Comparison

#### Executing via Python (`mysql-connector-python`):
```python
import mysql.connector
from mysql.connector import Error

try:
    # 1. Establish connection
    connection = mysql.connector.connect(
        host="localhost",
        user="root",
        password="your_password",
        database="school_attendance_system"
    )
    
    if connection.is_connected():
        cursor = connection.cursor(dictionary=True) # Return rows as Python dicts
        
        # 2. Parameterized query (Safeguards against SQL injection)
        sql_query = "SELECT student_id, first_name, last_name FROM students WHERE class_id = %s"
        target_class = (1,)
        
        cursor.execute(sql_query, target_class)
        students = cursor.fetchall()
        
        # 3. Process data programmatically
        for student in students:
            print(f"ID: {student['student_id']} -> Name: {student['first_name']} {student['last_name']}")
            
        # 4. Explicit commit for DML
        # connection.commit()

except Error as e:
    print(f"Database Error: {e}")

finally:
    if 'connection' in locals() and connection.is_connected():
        cursor.close()
        connection.close()
```

#### Executing via MySQL Workbench:
```sql
-- 1. Select Database
USE school_attendance_system;

-- 2. Run Query directly (Press Ctrl + Enter)
SELECT student_id, first_name, last_name 
FROM students 
WHERE class_id = 1;

-- 3. Output is rendered visually in the interactive Result Grid below.
```

---

## Question 3: School Attendance System (ERD & SQL Schema)

A **School Attendance System** tracks daily student attendance across classes and sections, recorded by teachers.

---

### 3.1 Business Requirements & Cardinalities
1. **Class (Grade / Section)**:
   - A school has multiple classes (e.g., Grade 6 - Section A).
   - One Class contains **Many** Students ($1 : N$).
2. **Student**:
   - Belongs to exactly **One** Class.
   - Has **Many** Attendance records over time ($1 : N$).
3. **Teacher**:
   - Assigned to take attendance for classes.
   - One Teacher records **Many** Attendance entries ($1 : N$).
4. **Attendance**:
   - Records the presence status (`Present`, `Absent`, `Late`, `Excused`) for a specific student on a specific date.
   - **Critical Integrity Rule**: A student can have **only ONE attendance record per date**. This is enforced via a **Composite Unique Constraint** on `(student_id, attendance_date)`.

---

### 3.2 Entity-Relationship Diagram (ERD)

```mermaid
erDiagram
    CLASSES ||--|{ STUDENTS : "enrolls (1:N)"
    CLASSES ||--o{ ATTENDANCE : "conducted_for (1:N)"
    TEACHERS ||--o{ ATTENDANCE : "recorded_by (1:N)"
    STUDENTS ||--|{ ATTENDANCE : "has (1:N)"

    CLASSES {
        int class_id PK
        string class_name
        string section
        string academic_year
        int room_number
    }

    STUDENTS {
        int student_id PK
        string roll_number UK
        string first_name
        string last_name
        date date_of_birth
        string gender
        string guardian_phone
        int class_id FK
    }

    TEACHERS {
        int teacher_id PK
        string employee_code UK
        string first_name
        string last_name
        string email UK
        string phone_number
    }

    ATTENDANCE {
        bigint attendance_id PK
        int student_id FK
        int class_id FK
        int recorded_by_teacher_id FK
        date attendance_date
        enum status
        string remarks
        timestamp created_at
    }
```

---

### 3.3 Complete MySQL Schema Script

Below is the complete, runnable SQL script containing database creation, table DDL with constraints, sample seed data, and analytical attendance reports:

```sql
-- =====================================================================
-- SCHOOL ATTENDANCE SYSTEM: DATABASE SCHEMA & DEMO SCRIPT
-- =====================================================================

DROP DATABASE IF EXISTS school_attendance_system;
CREATE DATABASE school_attendance_system;
USE school_attendance_system;

-- ---------------------------------------------------------------------
-- TABLE 1: CLASSES
-- Stores class grades and sections (e.g., Grade 10 - Section A)
-- ---------------------------------------------------------------------
CREATE TABLE classes (
    class_id INT AUTO_INCREMENT PRIMARY KEY,
    class_name VARCHAR(50) NOT NULL,            -- e.g., 'Grade 10', 'Class 8'
    section VARCHAR(10) NOT NULL,               -- e.g., 'A', 'B', 'Science'
    academic_year YEAR NOT NULL,                -- e.g., 2026
    room_number VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Constraint: A section cannot be duplicated in the same class and year
    CONSTRAINT uq_class_section_year UNIQUE (class_name, section, academic_year)
);

-- ---------------------------------------------------------------------
-- TABLE 2: TEACHERS
-- Stores school faculty members who mark and authorize attendance
-- ---------------------------------------------------------------------
CREATE TABLE teachers (
    teacher_id INT AUTO_INCREMENT PRIMARY KEY,
    employee_code VARCHAR(20) NOT NULL UNIQUE,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    phone_number VARCHAR(20) NOT NULL,
    is_active TINYINT(1) DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ---------------------------------------------------------------------
-- TABLE 3: STUDENTS
-- Stores student profiles linked to their enrolled class
-- ---------------------------------------------------------------------
CREATE TABLE students (
    student_id INT AUTO_INCREMENT PRIMARY KEY,
    roll_number VARCHAR(20) NOT NULL UNIQUE,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    date_of_birth DATE NOT NULL,
    gender ENUM('Male', 'Female', 'Other') NOT NULL,
    guardian_name VARCHAR(100) NOT NULL,
    guardian_phone VARCHAR(20) NOT NULL,
    class_id INT NOT NULL,
    enrollment_status ENUM('Active', 'Transferred', 'Graduated') DEFAULT 'Active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Foreign Key Constraint linking student to class
    CONSTRAINT fk_students_class 
        FOREIGN KEY (class_id) 
        REFERENCES classes(class_id)
        ON UPDATE CASCADE 
        ON DELETE RESTRICT
);

-- ---------------------------------------------------------------------
-- TABLE 4: ATTENDANCE
-- Stores daily attendance records for students
-- ---------------------------------------------------------------------
CREATE TABLE attendance (
    attendance_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    class_id INT NOT NULL,
    recorded_by_teacher_id INT NOT NULL,
    attendance_date DATE NOT NULL,
    status ENUM('Present', 'Absent', 'Late', 'Excused') NOT NULL DEFAULT 'Present',
    remarks VARCHAR(255),
    recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Business Constraint: A student can only have ONE attendance mark per date
    CONSTRAINT uq_student_daily_attendance UNIQUE (student_id, attendance_date),
    
    -- Foreign Key: Links to student
    CONSTRAINT fk_att_student 
        FOREIGN KEY (student_id) 
        REFERENCES students(student_id)
        ON UPDATE CASCADE 
        ON DELETE CASCADE,
        
    -- Foreign Key: Links to class
    CONSTRAINT fk_att_class 
        FOREIGN KEY (class_id) 
        REFERENCES classes(class_id)
        ON UPDATE CASCADE 
        ON DELETE CASCADE,
        
    -- Foreign Key: Links to teacher who recorded the attendance
    CONSTRAINT fk_att_teacher 
        FOREIGN KEY (recorded_by_teacher_id) 
        REFERENCES teachers(teacher_id)
        ON UPDATE CASCADE 
        ON DELETE RESTRICT
);

-- =====================================================================
-- SEED DATA INSERTION
-- =====================================================================

-- 1. Insert Classes
INSERT INTO classes (class_name, section, academic_year, room_number) VALUES
    ('Grade 9', 'A', 2026, 'Room 301'),
    ('Grade 10', 'B', 2026, 'Room 305');

-- 2. Insert Teachers
INSERT INTO teachers (employee_code, first_name, last_name, email, phone_number) VALUES
    ('TCH-1001', 'Farhana', 'Yasmin', 'farhana@school.edu', '01711000111'),
    ('TCH-1002', 'Rafiqul', 'Islam', 'rafiq@school.edu', '01811000222');

-- 3. Insert Students into Grade 10 - Section B (class_id = 2)
INSERT INTO students (roll_number, first_name, last_name, date_of_birth, gender, guardian_name, guardian_phone, class_id) VALUES
    ('G10-001', 'Tanvir', 'Hasan', '2010-05-14', 'Male', 'Anwar Hossain', '01911000333', 2),
    ('G10-002', 'Ayesha', 'Siddiqua', '2010-09-22', 'Female', 'Nurul Islam', '01911000444', 2),
    ('G10-003', 'Mehedi', 'Hasan', '2009-12-01', 'Male', 'Jahangir Alam', '01911000555', 2),
    ('G10-004', 'Nusrat', 'Jahan', '2010-03-18', 'Female', 'Mokhlesur Rahman', '01911000666', 2);

-- 4. Insert Daily Attendance for Date: 2026-11-26
INSERT INTO attendance (student_id, class_id, recorded_by_teacher_id, attendance_date, status, remarks) VALUES
    (1, 2, 1, '2026-11-26', 'Present', 'On time'),
    (2, 2, 1, '2026-11-26', 'Present', 'On time'),
    (3, 2, 1, '2026-11-26', 'Absent', 'Fever notice received from guardian'),
    (4, 2, 1, '2026-11-26', 'Late', 'Arrived 15 minutes late');

-- =====================================================================
-- PRACTICAL ATTENDANCE QUERIES & REPORTS
-- =====================================================================

-- Query 1: Daily Attendance Register for a Specific Class
SELECT 
    s.roll_number,
    CONCAT(s.first_name, ' ', s.last_name) AS student_name,
    c.class_name,
    c.section,
    a.attendance_date,
    a.status AS attendance_status,
    CONCAT(t.first_name, ' ', t.last_name) AS marked_by_teacher,
    a.remarks
FROM attendance a
JOIN students s ON a.student_id = s.student_id
JOIN classes c ON a.class_id = c.class_id
JOIN teachers t ON a.recorded_by_teacher_id = t.teacher_id
WHERE a.attendance_date = '2026-11-26' AND c.class_id = 2
ORDER BY s.roll_number ASC;

-- Query 2: Daily Attendance Summary (Total Present, Absent, Late count)
SELECT 
    c.class_name,
    c.section,
    a.attendance_date,
    COUNT(s.student_id) AS total_enrolled,
    SUM(CASE WHEN a.status = 'Present' THEN 1 ELSE 0 END) AS total_present,
    SUM(CASE WHEN a.status = 'Absent' THEN 1 ELSE 0 END) AS total_absent,
    SUM(CASE WHEN a.status = 'Late' THEN 1 ELSE 0 END) AS total_late,
    ROUND(
        (SUM(CASE WHEN a.status IN ('Present', 'Late') THEN 1 ELSE 0 END) / COUNT(s.student_id)) * 100, 
        2
    ) AS attendance_percentage
FROM attendance a
JOIN students s ON a.student_id = s.student_id
JOIN classes c ON a.class_id = c.class_id
WHERE a.attendance_date = '2026-11-26'
GROUP BY c.class_id, a.attendance_date;
```
