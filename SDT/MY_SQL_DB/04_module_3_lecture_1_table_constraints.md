# Module 3 Lecture 1: SQL CREATE TABLE Constraints

---

## 1. Introduction to SQL Constraints

### 1.1 What are Constraints?
In SQL, **Constraints** are rules enforced on data columns in a table. They dictate what kind of data can be inserted, updated, or stored. If an operation violates any constraint, the database engine **rejects the transaction** and throws an error.

### 1.2 Why Do We Need Constraints?
Constraints guarantee **Data Integrity** across three critical dimensions:
1. **Entity Integrity**: Every row is uniquely identifiable (e.g., via `PRIMARY KEY`, `UNIQUE`).
2. **Domain Integrity**: Data stored in a column conforms to allowed values, valid ranges, and proper format (e.g., via `CHECK`, `NOT NULL`, `DEFAULT`).
3. **Referential Integrity**: Relationships between related tables stay valid, preventing orphan records (e.g., via `FOREIGN KEY`).

### 1.3 Column-Level vs. Table-Level Constraints
- **Column-Level Constraint**: Defined immediately after the column's data type. It applies only to that single column.
  ```sql
  email VARCHAR(100) NOT NULL UNIQUE
  ```
- **Table-Level Constraint**: Defined at the bottom of the `CREATE TABLE` statement, separated from column declarations. It can apply to single columns or span **multiple columns** (mandatory for composite keys or multi-column foreign keys).
  ```sql
  CONSTRAINT chk_dates CHECK (end_date >= start_date)
  ```

---

## 2. In-Depth Guide to the 6 Core SQL Constraints

---

### 2.1 `NOT NULL` Constraint

#### Definition:
By default, a column in MySQL allows `NULL` (unknown, missing, or empty value). The `NOT NULL` constraint enforces that a column **must always have a valid value**. You cannot insert or update a row without providing a value for this column.

#### Key Points:
- Evaluated as a column-level constraint.
- `NULL` is not the same as zero (`0`) or an empty string (`""`); `NULL` means absence of any value.
- Primary key columns automatically enforce `NOT NULL`.

#### SQL Syntax & Example:
```sql
CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL, -- Mandatory field
    last_name VARCHAR(50) NOT NULL,  -- Mandatory field
    middle_name VARCHAR(50)          -- Optional field (Allows NULL)
);

-- SUCCESS: Mandatory fields provided
INSERT INTO users (first_name, last_name, middle_name)
VALUES ('Tanvir', 'Hasan', 'Ahmed');

-- SUCCESS: Optional field omitted (defaults to NULL)
INSERT INTO users (first_name, last_name)
VALUES ('Sadia', 'Sultana');

-- ERROR (Violates NOT NULL):
-- Error Code: 1364. Field 'first_name' doesn't have a default value
-- INSERT INTO users (last_name) VALUES ('Rahman');
```

---

### 2.2 `UNIQUE` Constraint

#### Definition:
The `UNIQUE` constraint guarantees that all values in a column (or a combination of columns) are **distinct from one another**. No two rows can share the same value in a `UNIQUE` column.

#### Difference Between `UNIQUE` and `PRIMARY KEY`:
| Feature | `UNIQUE` Constraint | `PRIMARY KEY` Constraint |
| :--- | :--- | :--- |
| **Nullability** | Can accept `NULL` values (MySQL allows multiple `NULL`s). | **Never** allows `NULL`. |
| **Quantity per Table** | Multiple `UNIQUE` columns allowed per table. | Only **one** `PRIMARY KEY` allowed per table. |
| **Purpose** | Prevents duplication of secondary keys (e.g., email, NID). | Main identifier for table records. |

#### SQL Syntax & Example:
```sql
CREATE TABLE customers (
    customer_id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE,           -- Column-level UNIQUE constraint
    nid_number VARCHAR(20),
    
    -- Table-level UNIQUE constraint with custom name
    CONSTRAINT uq_customer_nid UNIQUE (nid_number)
);

-- SUCCESS:
INSERT INTO customers (full_name, email, nid_number)
VALUES ('Rahim Uddin', 'rahim@gmail.com', '1995123456789');

-- ERROR (Violates UNIQUE constraint):
-- Error Code: 1062. Duplicate entry 'rahim@gmail.com' for key 'customers.email'
-- INSERT INTO customers (full_name, email, nid_number)
-- VALUES ('Karim Uddin', 'rahim@gmail.com', '1998987654321');
```

---

### 2.3 `PRIMARY KEY` Constraint

#### Definition:
A `PRIMARY KEY` constraint uniquely identifies each row in a database table. It is mathematically the combination of:
$$\text{PRIMARY KEY} = \text{NOT NULL} + \text{UNIQUE}$$

#### Key Rules:
1. Every table should have exactly **one** primary key.
2. It cannot contain `NULL` or duplicate values.
3. Automatically creates a clustered B-Tree index for lightning-fast lookups.
4. Often paired with `AUTO_INCREMENT` in MySQL to auto-generate sequential IDs.

#### SQL Syntax & Example:
```sql
-- Single Column Primary Key
CREATE TABLE courses (
    course_id INT AUTO_INCREMENT,
    course_name VARCHAR(100) NOT NULL,
    course_fee DECIMAL(8, 2) NOT NULL,
    
    -- Defining Primary Key
    PRIMARY KEY (course_id)
);

-- SUCCESS:
INSERT INTO courses (course_name, course_fee) 
VALUES ('MySQL & Database Design', 4500.00);

-- Composite Primary Key Example (Multiple columns forming one Primary Key)
CREATE TABLE student_course_enrollment (
    student_id INT NOT NULL,
    course_id INT NOT NULL,
    enroll_date DATE NOT NULL,
    
    -- Composite Primary Key
    PRIMARY KEY (student_id, course_id)
);
```

---

### 2.4 `FOREIGN KEY` Constraint

#### Definition:
A `FOREIGN KEY` is a column (or set of columns) in a **Child Table** that links to the `PRIMARY KEY` (or `UNIQUE` key) in a **Parent Table**. It enforces **Referential Integrity**, ensuring you cannot create orphan records or reference nonexistent parents.

#### Referential Actions on `DELETE` and `UPDATE`:
- `CASCADE`: If parent record is deleted/updated, matching child records are automatically deleted/updated.
- `SET NULL`: If parent record is deleted/updated, child foreign key value is set to `NULL`.
- `RESTRICT` / `NO ACTION`: Prevents deletion/update of the parent row if child rows exist.

#### SQL Syntax & Example:
```sql
-- 1. PARENT TABLE: departments
CREATE TABLE departments (
    dept_id INT AUTO_INCREMENT PRIMARY KEY,
    dept_name VARCHAR(50) NOT NULL UNIQUE
);

-- 2. CHILD TABLE: professors (references departments)
CREATE TABLE professors (
    prof_id INT AUTO_INCREMENT PRIMARY KEY,
    prof_name VARCHAR(100) NOT NULL,
    dept_id INT, -- Foreign key column
    
    -- Defining Foreign Key constraint
    CONSTRAINT fk_prof_dept
        FOREIGN KEY (dept_id)
        REFERENCES departments(dept_id)
        ON UPDATE CASCADE
        ON DELETE SET NULL
);

-- Insert into Parent:
INSERT INTO departments (dept_name) VALUES ('Computer Science'), ('Mathematics');

-- SUCCESS (Valid child insert referencing existing dept_id = 1):
INSERT INTO professors (prof_name, dept_id) VALUES ('Dr. Monirul Islam', 1);

-- ERROR (Violates FOREIGN KEY constraint):
-- Error Code: 1452. Cannot add or update a child row: a foreign key constraint fails
-- INSERT INTO professors (prof_name, dept_id) VALUES ('Dr. Unknown', 99);
```

---

### 2.5 `CHECK` Constraint

#### Definition:
The `CHECK` constraint specifies a logical condition that must evaluate to `TRUE` (or `UNKNOWN` for NULLs) for any inserted or updated value. If the condition evaluates to `FALSE`, MySQL blocks the record.

> **Note for MySQL Users**: Full support for `CHECK` constraints was introduced in **MySQL 8.0.16+**. In older versions (like MySQL 5.7), the syntax was parsed but ignored.

#### Common Use Cases:
- Restricting numbers to positive values (`price > 0`).
- Validating age thresholds (`age >= 18`).
- Restricting percentage ranges (`percentage BETWEEN 0 AND 100`).
- Enforcing string formatting or character length.

#### SQL Syntax & Example:
```sql
CREATE TABLE accounts (
    account_number INT AUTO_INCREMENT PRIMARY KEY,
    account_holder VARCHAR(100) NOT NULL,
    balance DECIMAL(12, 2) NOT NULL,
    age INT NOT NULL,
    
    -- Column-level or Table-level CHECK constraints:
    CONSTRAINT chk_min_balance CHECK (balance >= 500.00), -- Minimum 500 BDT opening balance
    CONSTRAINT chk_legal_age CHECK (age >= 18)            -- Must be adult
);

-- SUCCESS: Both conditions satisfied (balance >= 500 and age >= 18)
INSERT INTO accounts (account_holder, balance, age)
VALUES ('Ayesha Siddiqa', 5000.00, 24);

-- ERROR (Violates CHECK constraint chk_min_balance):
-- Error Code: 3819. Check constraint 'chk_min_balance' is violated.
-- INSERT INTO accounts (account_holder, balance, age) VALUES ('Kamal', 200.00, 30);

-- ERROR (Violates CHECK constraint chk_legal_age):
-- Error Code: 3819. Check constraint 'chk_legal_age' is violated.
-- INSERT INTO accounts (account_holder, balance, age) VALUES ('Underage Boy', 1000.00, 16);
```

---

### 2.6 `DEFAULT` Constraint

#### Definition:
The `DEFAULT` constraint provides a predefined fallback value for a column whenever an `INSERT` statement does not supply an explicit value for it.

#### Key Points:
- Can provide constant values (e.g., `'Active'`, `0`, `'Pending'`).
- Can provide SQL built-in system values (e.g., `CURRENT_TIMESTAMP`, `CURRENT_DATE`).
- If an explicit value or explicit `NULL` is provided in the insert statement, the `DEFAULT` value is overridden.

#### SQL Syntax & Example:
```sql
CREATE TABLE orders (
    order_id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT NOT NULL,
    order_status VARCHAR(20) DEFAULT 'Pending',         -- Default string
    discount_amount DECIMAL(6, 2) DEFAULT 0.00,         -- Default numeric value
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP      -- Default current system time
);

-- SUCCESS: Only providing customer_id; all other fields use DEFAULT values
INSERT INTO orders (customer_id) 
VALUES (101);

-- Inspect the inserted row:
-- order_status -> 'Pending'
-- discount_amount -> 0.00
-- created_at -> Current system timestamp (e.g. 2026-11-12 13:15:00)

-- SUCCESS: Overriding default values
INSERT INTO orders (customer_id, order_status, discount_amount)
VALUES (102, 'Confirmed', 50.00);
```

---

## 3. Master Summary: All 6 Constraints at a Glance

| Constraint | Type | Primary Purpose | Allows NULL? | Allows Duplicates? |
| :--- | :--- | :--- | :--- | :--- |
| **`NOT NULL`** | Domain Integrity | Guarantees column always has data. | ❌ No | ✔️ Yes |
| **`UNIQUE`** | Entity Integrity | Ensures all values in column are distinct. | ✔️ Yes | ❌ No |
| **`PRIMARY KEY`**| Entity Integrity | Uniquely identifies each row (`NOT NULL + UNIQUE`). | ❌ No | ❌ No |
| **`FOREIGN KEY`**| Referential Integrity | Links child table to parent table. | ✔️ Yes (unless `NOT NULL`)| ✔️ Yes |
| **`CHECK`** | Domain Integrity | Limits allowed range/values via boolean condition. | ✔️ Yes (unless `NOT NULL`)| ✔️ Yes |
| **`DEFAULT`** | Convenience / Integrity | Sets automated fallback value when omitted. | ✔️ Yes | ✔️ Yes |

---

## 4. Complete Unified Demonstration Script (Module 3 Lecture 1)

This all-in-one script demonstrates all 6 constraints working harmoniously inside a university management database:

```sql
-- 1. Setup Database
DROP DATABASE IF EXISTS university_system;
CREATE DATABASE university_system;
USE university_system;

-- 2. Parent Table: departments (Demonstrates PRIMARY KEY, NOT NULL, UNIQUE, DEFAULT)
CREATE TABLE departments (
    dept_id INT AUTO_INCREMENT PRIMARY KEY,                -- PRIMARY KEY
    dept_code VARCHAR(10) NOT NULL UNIQUE,                 -- NOT NULL + UNIQUE
    dept_name VARCHAR(100) NOT NULL,                       -- NOT NULL
    building_name VARCHAR(50) DEFAULT 'Main Campus',       -- DEFAULT
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP         -- DEFAULT
);

-- 3. Child Table: students (Demonstrates ALL 6 CONSTRAINTS)
CREATE TABLE students (
    student_id INT AUTO_INCREMENT PRIMARY KEY,             -- PRIMARY KEY
    first_name VARCHAR(50) NOT NULL,                       -- NOT NULL
    last_name VARCHAR(50) NOT NULL,                        -- NOT NULL
    email VARCHAR(100) NOT NULL UNIQUE,                    -- NOT NULL + UNIQUE
    registration_no VARCHAR(20) NOT NULL UNIQUE,           -- NOT NULL + UNIQUE
    cgpa DECIMAL(3, 2) DEFAULT 0.00,                       -- DEFAULT
    age INT NOT NULL,                                      -- NOT NULL
    account_status ENUM('Active', 'Suspended') DEFAULT 'Active', -- DEFAULT
    dept_id INT,                                           -- Foreign Key Column
    
    -- CHECK Constraints (Valid range validation)
    CONSTRAINT chk_valid_cgpa CHECK (cgpa >= 0.00 AND cgpa <= 4.00),
    CONSTRAINT chk_student_age CHECK (age >= 17),
    
    -- FOREIGN KEY Constraint (Referential Integrity)
    CONSTRAINT fk_students_dept 
        FOREIGN KEY (dept_id) 
        REFERENCES departments(dept_id)
        ON UPDATE CASCADE 
        ON DELETE SET NULL
);

-- =====================================================================
-- TESTING CONSTRAINTS (VALID & INVALID INSERTS)
-- =====================================================================

-- Step A: Insert valid departments
INSERT INTO departments (dept_code, dept_name) VALUES 
    ('CSE', 'Computer Science and Engineering'),
    ('EEE', 'Electrical and Electronic Engineering');

-- Step B: Insert valid student (Using defaults for building, cgpa, and status)
INSERT INTO students (first_name, last_name, email, registration_no, age, dept_id)
VALUES ('Tanvir', 'Hasan', 'tanvir.cse@uni.edu', 'REG2026001', 20, 1);

-- Step C: Test Violations (Uncomment to observe MySQL errors in Workbench):

-- 1. NOT NULL Violation:
-- INSERT INTO students (last_name, email, registration_no, age) VALUES ('Smith', 's@u.edu', 'REG002', 20);

-- 2. UNIQUE Violation:
-- INSERT INTO students (first_name, last_name, email, registration_no, age, dept_id)
-- VALUES ('Duplicate', 'User', 'tanvir.cse@uni.edu', 'REG2026099', 21, 1);

-- 3. CHECK Violation (Age < 17 or CGPA > 4.00):
-- INSERT INTO students (first_name, last_name, email, registration_no, age, cgpa, dept_id)
-- VALUES ('Underage', 'Kid', 'kid@uni.edu', 'REG2026003', 15, 3.50, 1);

-- 4. FOREIGN KEY Violation (dept_id = 999 does not exist):
-- INSERT INTO students (first_name, last_name, email, registration_no, age, dept_id)
-- VALUES ('Orphan', 'Student', 'orphan@uni.edu', 'REG2026004', 22, 999);

-- Step D: Query records to verify valid data and defaults
SELECT * FROM departments;
SELECT * FROM students;
```
