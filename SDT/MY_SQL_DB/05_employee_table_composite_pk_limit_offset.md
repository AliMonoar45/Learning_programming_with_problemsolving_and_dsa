# SQL Practice Guide: Employee Table Constraints, Composite Primary Keys & LIMIT Syntax

---

## Part 1: Employee Table Design with Proper Constraints

### 1.1 Requirements Breakdown
We need to create an `Employee` table with the following fields and constraints:

| Field Name | Data Type | Suggested Column Name | Applied Constraints & Rationale |
| :--- | :--- | :--- | :--- |
| **EmpId** | `INT` | `emp_id` | `PRIMARY KEY`, `AUTO_INCREMENT`, `NOT NULL` (Uniquely identifies each employee). |
| **EmpName** | `VARCHAR(100)` | `emp_name` | `NOT NULL` (An employee must have a name). |
| **Joining Year** | `YEAR` or `INT` | `joining_year` | `NOT NULL`, `CHECK (joining_year >= 1990)` (Ensures valid business calendar year). |
| **Birthday** | `DATE` | `birthday` | `NOT NULL`, `CHECK (birthday <= '2000-12-31')` (Must **not** be born after the year 2000). |
| **Designation** | `VARCHAR(50)` | `designation` | `NOT NULL`, `DEFAULT 'Junior Executive'` (Standard default role). |
| **Salary** | `DECIMAL(10, 2)`| `salary` | `NOT NULL`, `CHECK (salary > 0)` (Salary must be a positive monetary value). |

---

### 1.2 SQL Table Definition

```sql
-- Create or switch to your database
CREATE DATABASE IF NOT EXISTS company_hrms;
USE company_hrms;

-- Drop table if it already exists to start fresh
DROP TABLE IF EXISTS Employee;

-- Create Employee table with proper constraints
CREATE TABLE Employee (
    emp_id INT AUTO_INCREMENT PRIMARY KEY,
    emp_name VARCHAR(100) NOT NULL,
    joining_year YEAR NOT NULL,
    birthday DATE NOT NULL,
    designation VARCHAR(50) NOT NULL DEFAULT 'Junior Executive',
    salary DECIMAL(10, 2) NOT NULL,
    
    -- Constraint 1: Birthday must NOT be after the year 2000 (i.e., on or before 2000-12-31)
    CONSTRAINT chk_emp_birthday CHECK (birthday <= '2000-12-31'),
    
    -- Constraint 2: Salary must be strictly positive
    CONSTRAINT chk_emp_salary CHECK (salary > 0.00),
    
    -- Constraint 3: Joining year cannot be before the company was established (e.g., 1990)
    CONSTRAINT chk_joining_year CHECK (joining_year >= 1990)
);

-- Inspect the table structure in MySQL
DESCRIBE Employee;
```

> **Alternative Birthday Check**: You can also write the check constraint using MySQL's built-in `YEAR()` function:
> ```sql
> CONSTRAINT chk_emp_birthday CHECK (YEAR(birthday) <= 2000)
> ```

---

### 1.3 Testing Constraints (Valid & Invalid Inserts)

#### Case A: Valid Insertions (Success)
```sql
-- Insert 1: Providing all fields explicitly (Birthday is in 1995 -> valid)
INSERT INTO Employee (emp_name, joining_year, birthday, designation, salary)
VALUES ('Tanvir Ahmed', 2021, '1995-04-12', 'Software Engineer', 65000.00);

-- Insert 2: Birthday is exactly on the edge (2000-12-31 -> valid)
INSERT INTO Employee (emp_name, joining_year, birthday, designation, salary)
VALUES ('Ayesha Rahman', 2023, '2000-12-31', 'QA Engineer', 52000.00);

-- Insert 3: Omitting designation to utilize DEFAULT value ('Junior Executive')
INSERT INTO Employee (emp_name, joining_year, birthday, salary)
VALUES ('Kamal Hossain', 2022, '1998-08-25', 35000.00);

-- View inserted records
SELECT * FROM Employee;
```

#### Case B: Violating Birthday Constraint (Failure)
```sql
-- Attempting to insert an employee born after 2000 (e.g., 2001-05-10):
INSERT INTO Employee (emp_name, joining_year, birthday, designation, salary)
VALUES ('Robin Khan', 2024, '2001-05-10', 'Intern', 25000.00);

-- MySQL Error Output:
-- Error Code: 3819. Check constraint 'chk_emp_birthday' is violated.
```

#### Case C: Violating Salary Constraint (Failure)
```sql
-- Attempting to insert a negative or zero salary:
INSERT INTO Employee (emp_name, joining_year, birthday, designation, salary)
VALUES ('Sabbir Islam', 2022, '1999-01-15', 'Officer', -5000.00);

-- MySQL Error Output:
-- Error Code: 3819. Check constraint 'chk_emp_salary' is violated.
```

---

## Part 2: How to Make a Composite Primary Key Constraint

### 2.1 What is a Composite Primary Key?
A **Composite Primary Key** (or Compound Primary Key) is a primary key that consists of **two or more columns** combined together to uniquely identify a record in a table.

### 2.2 Why and When is it Used?
- When a single column cannot guarantee uniqueness on its own.
- Heavily utilized in **Junction / Bridge tables** that resolve **Many-to-Many (N:M)** relationships.
- **Rule**: While individual columns participating in the key can contain repeating values across different rows, their **combination** must be strictly unique, and **none of the component columns can be `NULL`**.

### 2.3 Syntax Rule
A composite primary key **must be declared at the table level** using the `PRIMARY KEY (col1, col2, ...)` syntax at the bottom of the table definition. It cannot be defined inline next to an individual column data type.

---

### 2.4 Real-World Example: Project Assignment Table
Consider an IT company where:
- An employee can work on multiple projects.
- A project can have multiple employees assigned.
- The same employee **cannot be assigned to the exact same project more than once**.

```sql
-- 1. Parent Table: Projects
CREATE TABLE Projects (
    project_id INT AUTO_INCREMENT PRIMARY KEY,
    project_name VARCHAR(100) NOT NULL
);

-- 2. Junction Table: Project_Assignments (Has Composite Primary Key)
CREATE TABLE Project_Assignments (
    emp_id INT NOT NULL,
    project_id INT NOT NULL,
    assigned_date DATE NOT NULL,
    role_in_project VARCHAR(50) DEFAULT 'Developer',
    
    -- COMPOSITE PRIMARY KEY (emp_id + project_id)
    PRIMARY KEY (emp_id, project_id),
    
    -- Foreign Key references to ensure data integrity
    CONSTRAINT fk_assign_employee 
        FOREIGN KEY (emp_id) REFERENCES Employee(emp_id) 
        ON DELETE CASCADE,
    CONSTRAINT fk_assign_project 
        FOREIGN KEY (project_id) REFERENCES Projects(project_id) 
        ON DELETE CASCADE
);
```

#### Testing the Composite Primary Key:
```sql
-- Insert sample projects
INSERT INTO Projects (project_name) 
VALUES ('E-Commerce Platform'), ('Mobile Banking App');

-- Valid Assignment 1: Employee 1 assigned to Project 1
INSERT INTO Project_Assignments (emp_id, project_id, assigned_date, role_in_project)
VALUES (1, 1, '2026-01-15', 'Lead Backend');

-- Valid Assignment 2: Employee 1 assigned to Project 2 (Allowed: different project_id)
INSERT INTO Project_Assignments (emp_id, project_id, assigned_date, role_in_project)
VALUES (1, 2, '2026-02-01', 'Architect');

-- Valid Assignment 3: Employee 2 assigned to Project 1 (Allowed: different emp_id)
INSERT INTO Project_Assignments (emp_id, project_id, assigned_date, role_in_project)
VALUES (2, 1, '2026-02-10', 'QA Specialist');

-- INVALID INSERT (Will FAIL):
-- Attempting to assign Employee 1 to Project 1 again!
INSERT INTO Project_Assignments (emp_id, project_id, assigned_date, role_in_project)
VALUES (1, 1, '2026-03-01', 'Tester');

-- MySQL Error Output:
-- Error Code: 1062. Duplicate entry '1-1' for key 'Project_Assignments.PRIMARY'
```

---

## Part 3: Can LIMIT + OFFSET Features Be Done Using Only `LIMIT` Syntax? How?

### 3.1 The Direct Answer: **YES!**
In MySQL, you **can** perform the exact same pagination behavior without using the `OFFSET` keyword at all. 

MySQL supports a **two-argument comma-separated `LIMIT` syntax**:
```sql
LIMIT offset, count;
```

---

### 3.2 Syntax Comparison & The Critical Argument Order

Pay close attention to the order of arguments between the two formats:

| Format | Keyword Order | Meaning of First Parameter | Meaning of Second Parameter |
| :--- | :--- | :--- | :--- |
| **Format 1 (Standard SQL)** | `LIMIT count OFFSET offset;` | Number of rows to fetch (`count`) | Number of rows to skip (`offset`) |
| **Format 2 (Comma Syntax)** | `LIMIT offset, count;` | Number of rows to skip (`offset`) | Number of rows to fetch (`count`) |

> ⚠️ **CAUTION**: When using the comma format `LIMIT a, b`, the first number `a` is the **OFFSET** (rows to skip), and the second number `b` is the **COUNT** (maximum rows to return).

---

### 3.3 Visual Demonstration & Code Examples

Suppose we have an `Employee` table with 10 records ordered by `emp_id`:

```sql
-- View all 10 employees
SELECT emp_id, emp_name, salary FROM Employee ORDER BY emp_id;
```

#### Example 1: Skip the first 2 rows and return the next 3 rows
Both queries below return **identical** results:

```sql
-- Using LIMIT + OFFSET:
SELECT emp_id, emp_name, salary 
FROM Employee 
ORDER BY emp_id 
LIMIT 3 OFFSET 2;

-- Using ONLY LIMIT (offset, count):
SELECT emp_id, emp_name, salary 
FROM Employee 
ORDER BY emp_id 
LIMIT 2, 3;
```
**Result**: Rows at index 3, 4, and 5 (i.e. skips row 1 and row 2, then takes 3 rows).

---

### 3.4 Pagination Example: Building Page 1, Page 2, and Page 3

Suppose an application displays **5 records per page** (`page_size = 5`):

$$\text{offset} = (\text{page\_number} - 1) \times \text{page\_size}$$

| Page | Offset (Rows Skipped) | Limit Count (Page Size) | Syntax with `LIMIT + OFFSET` | Syntax with ONLY `LIMIT` |
| :--- | :--- | :--- | :--- | :--- |
| **Page 1** | 0 | 5 | `LIMIT 5 OFFSET 0;` | `LIMIT 0, 5;` *(or simply `LIMIT 5;`)* |
| **Page 2** | 5 | 5 | `LIMIT 5 OFFSET 5;` | `LIMIT 5, 5;` |
| **Page 3** | 10 | 5 | `LIMIT 5 OFFSET 10;` | `LIMIT 10, 5;` |
| **Page 4** | 15 | 5 | `LIMIT 5 OFFSET 15;` | `LIMIT 15, 5;` |

#### SQL Execution:
```sql
-- Fetch Page 1:
SELECT emp_id, emp_name FROM Employee ORDER BY emp_id LIMIT 0, 5;

-- Fetch Page 2:
SELECT emp_id, emp_name FROM Employee ORDER BY emp_id LIMIT 5, 5;

-- Fetch Page 3:
SELECT emp_id, emp_name FROM Employee ORDER BY emp_id LIMIT 10, 5;
```

---

## 4. Summary Quick-Reference Card

1. **Employee Table Constraint Checklist**:
   - `emp_id`: `INT AUTO_INCREMENT PRIMARY KEY`
   - `emp_name`: `VARCHAR(100) NOT NULL`
   - `birthday`: `DATE NOT NULL CHECK (birthday <= '2000-12-31')`
   - `salary`: `DECIMAL(10, 2) NOT NULL CHECK (salary > 0)`
   - `designation`: `DEFAULT 'Junior Executive'`

2. **Composite Primary Key**:
   - Declared at table level: `PRIMARY KEY (col1, col2)`
   - Guarantees uniqueness for the combined pair/group.
   - Ideal for junction/bridge tables.

3. **LIMIT vs LIMIT + OFFSET**:
   - `LIMIT 5 OFFSET 10;` $\equiv$ `LIMIT 10, 5;`
   - First parameter in comma syntax is **offset** (skip), second parameter is **count** (fetch).
