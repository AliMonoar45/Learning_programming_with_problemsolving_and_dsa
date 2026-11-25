# RDBMS, SQL, and MySQL Guide: Syntax, CRUD Operations & MySQL Workbench

---

## 1. Core Foundations: RDBMS, SQL, and MySQL

### 1.1 What is an RDBMS?

An **RDBMS (Relational Database Management System)** is software that manages data organized into tables consisting of columns (attributes) and rows (records), linked together by Primary and Foreign Keys.

### 1.2 What is SQL?

**SQL (Structured Query Language)** is the standard, declarative language used to communicate with, manage, and query relational database systems.

#### Categories of SQL Commands:

1. **DDL (Data Definition Language)**: Defines and modifies the structure/schema of database objects.
   - Commands: `CREATE`, `ALTER`, `DROP`, `TRUNCATE`, `RENAME`.
2. **DML (Data Manipulation Language)**: Manages and modifies the data inside tables.
   - Commands: `INSERT`, `UPDATE`, `DELETE`.
3. **DQL (Data Query Language)**: Retrieves data from tables.
   - Command: `SELECT`.
4. **DCL (Data Control Language)**: Manages permissions and user access rights.
   - Commands: `GRANT`, `REVOKE`.
5. **TCL (Transaction Control Language)**: Manages transactions and consistency.
   - Commands: `COMMIT`, `ROLLBACK`, `SAVEPOINT`.

### 1.3 What is MySQL?

**MySQL** is the world's most popular open-source relational database management system, developed and maintained by Oracle.

- **Client-Server Architecture**: The MySQL Server (`mysqld`) stores and processes data; clients (such as MySQL Workbench, CLI, web backends like Python, Node.js, PHP, Java) send SQL queries to it.
- **Key Features**: High performance, ACID compliance with the InnoDB engine, robust user privilege management, cross-platform support, and vast community backing.

---

## 2. Getting Started with MySQL Workbench

### 2.1 What is MySQL Workbench?

**MySQL Workbench** is the official visual graphical user interface (GUI) tool for MySQL developers, database architects, and DBAs. It provides:

- **SQL Development**: Visual editor for writing, testing, and debugging queries.
- **Data Modeling**: Visual ER diagram design and schema synchronization.
- **Server Administration**: User management, server status monitoring, and backup/restore.

### 2.2 MySQL Workbench Interface Layout

When you connect to your local MySQL instance (e.g., `Local instance MySQL80` at `localhost:3306`), you will see three main zones:

1. **Left Sidebar (Navigator)**:
   - **Schemas Tab**: Shows all databases, tables, views, stored procedures, and triggers.
   - Right-click and choose **Refresh All** anytime you create or drop an object.
2. **Center Panel (Query Editor)**:
   - Write SQL scripts here. Tabs allow multiple open scripts.
   - Below the editor is the **Result Grid** displaying tabular data returned by `SELECT` queries.
3. **Bottom Panel (Output / Action Log)**:
   - Shows query execution status:
     - 🟢 **Green checkmark**: Successful execution (shows affected rows and execution time).
     - 🔴 **Red cross**: Syntax or constraint error (shows error code and detailed message).
     - 🟡 **Yellow exclamation**: Warning.

### 2.3 Essential Shortcuts in MySQL Workbench

| Shortcut               | Action                        | Description                                                       |
| :--------------------- | :---------------------------- | :---------------------------------------------------------------- |
| `Ctrl + Enter`         | **Execute Current Statement** | Runs the single query where your cursor is currently placed.      |
| `Ctrl + Shift + Enter` | **Execute All / Selection**   | Runs the entire script or currently highlighted block of queries. |
| `Ctrl + B`             | **Beautify / Format SQL**     | Formats keywords and indentations cleanly.                        |
| `Ctrl + T`             | **New Query Tab**             | Opens a blank SQL editor tab.                                     |
| `Ctrl + /`             | **Toggle Comment**            | Comments out or uncomments the selected line(s) with `-- `.       |

---

## 3. Step-by-Step MySQL Syntax & Code Guide

Below is a complete, structured reference covering database creation, table design, and the complete set of data operations (**CREATE, INSERT, READ, UPDATE, DROP**).

---

### Part A: Database Operations

#### 1. Create a New Database (Schema)

```sql
-- Create database if it does not already exist
CREATE DATABASE IF NOT EXISTS company_db;

-- List all databases on the MySQL server
SHOW DATABASES;

-- Select the active database context for subsequent queries
USE company_db;
```

> **Workbench Tip**: In MySQL Workbench, `DATABASE` and `SCHEMA` are synonyms. You can also right-click inside the **Navigator -> Schemas** pane and select **Create Schema...** to create one visually.

---

### Part B: CREATE Operations (DDL)

Creating tables involves defining column names, data types, and integrity constraints.

#### Common MySQL Data Types:

- `INT`: Whole numbers (integers).
- `VARCHAR(size)`: Variable-length text (e.g., `VARCHAR(100)`).
- `DECIMAL(precision, scale)`: Exact decimal numbers (e.g., `DECIMAL(10, 2)` for monetary values up to $99,999,999.99).
- `DATE`: Date format (`YYYY-MM-DD`).
- `DATETIME` / `TIMESTAMP`: Date and time format (`YYYY-MM-DD HH:MM:SS`).
- `BOOLEAN`: Alias for `TINYINT(1)` (values `0` for false, `1` for true).
- `ENUM('val1', 'val2', ...)`: Restricts values to a predefined list.

#### 2. Creating Tables with Constraints

Let's build two relational tables: `departments` (parent table) and `employees` (child table).

```sql
USE company_db;

-- 1. Create Parent Table: departments
CREATE TABLE IF NOT EXISTS departments (
    dept_id INT AUTO_INCREMENT PRIMARY KEY,
    dept_name VARCHAR(50) NOT NULL UNIQUE,
    location VARCHAR(100) DEFAULT 'Headquarters'
);

-- 2. Create Child Table: employees (with Foreign Key linking to departments)
CREATE TABLE IF NOT EXISTS employees (
    emp_id INT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    salary DECIMAL(10, 2) NOT NULL,
    hire_date DATE NOT NULL,
    status ENUM('Active', 'On Leave', 'Terminated') DEFAULT 'Active',
    dept_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    -- Constraint: Check salary is positive
    CONSTRAINT chk_positive_salary CHECK (salary > 0),

    -- Constraint: Foreign Key establishing relationship
    CONSTRAINT fk_emp_department
        FOREIGN KEY (dept_id)
        REFERENCES departments(dept_id)
        ON UPDATE CASCADE
        ON DELETE SET NULL
);

-- View table structures in MySQL
DESCRIBE departments;
DESCRIBE employees;
```

---

### Part C: INSERT Operations (DML)

The `INSERT INTO` statement adds new rows of data into a table.

#### 1. Single-Row Insert

```sql
-- Inserting into departments specifying column names
INSERT INTO departments (dept_name, location)
VALUES ('Engineering', 'Building A - Floor 4');
```

#### 2. Multi-Row Insert (Batch Insert)

```sql
-- Inserting multiple departments in a single query
INSERT INTO departments (dept_name, location)
VALUES
    ('Human Resources', 'Building B - Floor 1'),
    ('Marketing', 'Building B - Floor 2'),
    ('Finance', 'Building A - Floor 3');
```

#### 3. Inserting into Child Table with Foreign Keys

```sql
-- Inserting employee records linked to existing dept_id values
INSERT INTO employees (first_name, last_name, email, salary, hire_date, status, dept_id)
VALUES
    ('John', 'Doe', 'john.doe@company.com', 85000.00, '2023-01-15', 'Active', 1),
    ('Jane', 'Smith', 'jane.smith@company.com', 95000.00, '2022-06-01', 'Active', 1),
    ('Michael', 'Brown', 'michael.brown@company.com', 62000.00, '2024-03-10', 'Active', 2),
    ('Emily', 'Davis', 'emily.davis@company.com', 71000.00, '2021-11-20', 'On Leave', 3),
    ('David', 'Wilson', 'david.wilson@company.com', 89000.00, '2020-08-05', 'Active', 4),
    ('Sarah', 'Taylor', 'sarah.taylor@company.com', 78000.00, '2023-09-12', 'Active', NULL);
```

---

### Part D: READ / Query Operations (DQL)

The `SELECT` statement retrieves stored records from one or more tables.

#### 1. Basic Queries

```sql
-- Select all columns and all rows
SELECT * FROM employees;

-- Select specific columns (Best practice for performance)
SELECT emp_id, first_name, last_name, salary
FROM employees;
```

#### 2. Filtering with WHERE Clause & Comparison Operators

```sql
-- Equality and relational operators (=, !=, >, <, >=, <=)
SELECT * FROM employees
WHERE salary >= 80000.00;

-- Logical operators (AND, OR, NOT)
SELECT * FROM employees
WHERE salary >= 70000.00 AND status = 'Active';

-- Range check with BETWEEN
SELECT * FROM employees
WHERE hire_date BETWEEN '2022-01-01' AND '2023-12-31';

-- Membership matching with IN
SELECT * FROM employees
WHERE dept_id IN (1, 2);

-- Pattern matching with LIKE (% matches zero or more characters, _ matches one character)
SELECT * FROM employees
WHERE email LIKE '%@company.com';

-- Checking for NULL values (always use IS NULL / IS NOT NULL, never = NULL)
SELECT * FROM employees
WHERE dept_id IS NULL;
```

#### 3. Sorting and Pagination

```sql
-- Order by salary descending (highest first)
SELECT first_name, last_name, salary
FROM employees
ORDER BY salary DESC;

-- Multiple column sort: by status ASC, then salary DESC
SELECT first_name, last_name, status, salary
FROM employees
ORDER BY status ASC, salary DESC;

-- Pagination using LIMIT and OFFSET (Retrieve top 3 highest paid)
SELECT first_name, last_name, salary
FROM employees
ORDER BY salary DESC
LIMIT 3;

-- Skip first 2 rows, then get the next 2 rows (page 2)
SELECT first_name, last_name, salary
FROM employees
ORDER BY salary DESC
LIMIT 2 OFFSET 2;
```

#### 4. Aggregations, GROUP BY, and HAVING

```sql
-- Aggregate functions: COUNT, SUM, AVG, MIN, MAX
SELECT
    COUNT(*) AS total_employees,
    AVG(salary) AS average_salary,
    MAX(salary) AS maximum_salary,
    MIN(salary) AS minimum_salary
FROM employees;

-- Group by department and calculate department stats
SELECT
    dept_id,
    COUNT(*) AS employee_count,
    ROUND(AVG(salary), 2) AS avg_dept_salary
FROM employees
GROUP BY dept_id
HAVING employee_count >= 1;
```

#### 5. Relational Queries with JOIN

```sql
-- INNER JOIN: Combines rows where dept_id matches in both tables
SELECT
    e.emp_id,
    CONCAT(e.first_name, ' ', e.last_name) AS full_name,
    e.salary,
    d.dept_name,
    d.location
FROM employees e
INNER JOIN departments d ON e.dept_id = d.dept_id;

-- LEFT JOIN: Returns ALL employees even if they don't have a department assigned
SELECT
    e.emp_id,
    CONCAT(e.first_name, ' ', e.last_name) AS full_name,
    COALESCE(d.dept_name, 'Unassigned') AS department
FROM employees e
LEFT JOIN departments d ON e.dept_id = d.dept_id;
```

---

### Part E: UPDATE Operations (DML)

The `UPDATE` statement modifies existing records in a table.

> **CRITICAL RULE**: Always include a `WHERE` clause. Running `UPDATE` without a `WHERE` condition will update **every single row** in the table!

#### 1. Update a Single Record

```sql
-- Give John Doe a 10% raise
UPDATE employees
SET salary = salary * 1.10
WHERE emp_id = 1;
```

#### 2. Update Multiple Columns on Matching Rows

```sql
-- Update status and department for an employee
UPDATE employees
SET
    status = 'Active',
    dept_id = 1
WHERE emp_id = 6;
```

#### 3. Important: Safe Updates Mode in MySQL Workbench

By default, MySQL Workbench protects you from accidental mass updates with **Safe Updates Mode (Error Code 1175)**:

> _"Error Code: 1175. You are using safe update mode and you tried to update a table without a WHERE that uses a KEY column."_

**How to handle Safe Updates:**

- **Option 1 (Temporary via SQL)**:
  ```sql
  SET SQL_SAFE_UPDATES = 0; -- Disables safe updates for this session
  -- Run your update query here
  SET SQL_SAFE_UPDATES = 1; -- Re-enable it
  ```
- **Option 2 (Workbench GUI Settings)**:
  1. Click **Edit** in the top menu -> **Preferences...**
  2. Select **SQL Editor** on the left menu.
  3. Scroll to the bottom and **uncheck** _"Safe Updates (rejects UPDATEs and DELETEs with no key in WHERE clause)"_.
  4. Click **OK**, then disconnect and reconnect to your MySQL server.

---

### Part F: DELETE vs. TRUNCATE vs. DROP

Understanding the distinction between these three commands is crucial for database safety:

| Feature              | `DELETE`                                         | `TRUNCATE`                                    | `DROP`                                                           |
| :------------------- | :----------------------------------------------- | :-------------------------------------------- | :--------------------------------------------------------------- |
| **Command Category** | DML (Data Manipulation)                          | DDL (Data Definition)                         | DDL (Data Definition)                                            |
| **What it does**     | Removes specific rows matching a `WHERE` clause. | Empties all rows from the table at once.      | Deletes the table structure, definitions, and all data entirely. |
| **WHERE Clause**     | Supported (`WHERE condition`).                   | Not supported (wipes entire table).           | Not applicable.                                                  |
| **Speed**            | Slower (logs row-by-row deletions).              | Extremely fast (deallocates data pages).      | Immediate.                                                       |
| **Auto-Increment**   | Does **NOT** reset auto-increment counter.       | **Resets** auto-increment counter back to 1.  | Table ceases to exist.                                           |
| **Rollback**         | Can be rolled back inside transactions.          | Cannot be rolled back in most configurations. | Cannot be rolled back.                                           |

#### 1. DELETE Syntax

```sql
-- Delete a specific employee
DELETE FROM employees
WHERE emp_id = 5;

-- Delete all employees who have been terminated
DELETE FROM employees
WHERE status = 'Terminated';
```

#### 2. TRUNCATE Syntax

```sql
-- Empties all rows and resets AUTO_INCREMENT back to 1
-- Note: May fail if child foreign keys reference this table
TRUNCATE TABLE employees;
```

---

### Part G: DROP Operations (DDL)

The `DROP` statement permanently deletes an entire database object (table, view, index, or entire database).

#### 1. Dropping Tables

```sql
-- Drop child table first (due to foreign key dependencies)
DROP TABLE IF EXISTS employees;

-- Drop parent table
DROP TABLE IF EXISTS departments;
```

> **Caution with Foreign Keys**: If you try to run `DROP TABLE departments;` while `employees` still exists and has a Foreign Key pointing to `departments`, MySQL will throw:
> `Error Code: 3730. Cannot drop table 'departments' referenced by a foreign key constraint 'fk_emp_department' on table 'employees'.`
> You must drop the child table first, or drop the foreign key constraint.

#### 2. Dropping an Entire Database

```sql
-- Permanently deletes company_db and all its tables, data, and views
DROP DATABASE IF EXISTS company_db;
```

---

## 4. Complete End-to-End Walkthrough Script for MySQL Workbench

Copy and paste the script below into a new MySQL Workbench Query tab (`Ctrl + T`) and execute it using `Ctrl + Shift + Enter`.

```sql
-- =====================================================================
-- COMPLETE MYSQL CRUD & WORKBENCH DEMONSTRATION SCRIPT
-- =====================================================================

-- Step 1: Clean slate and database creation
DROP DATABASE IF EXISTS store_db;
CREATE DATABASE store_db;
USE store_db;

-- Step 2: CREATE Tables with Relationships
CREATE TABLE categories (
    category_id INT AUTO_INCREMENT PRIMARY KEY,
    category_name VARCHAR(50) NOT NULL UNIQUE,
    description TEXT
);

CREATE TABLE products (
    product_id INT AUTO_INCREMENT PRIMARY KEY,
    product_name VARCHAR(100) NOT NULL,
    price DECIMAL(10, 2) NOT NULL CHECK (price >= 0),
    stock_quantity INT NOT NULL DEFAULT 0,
    category_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_prod_category
        FOREIGN KEY (category_id)
        REFERENCES categories(category_id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
);

-- Step 3: INSERT Initial Data
INSERT INTO categories (category_name, description) VALUES
    ('Electronics', 'Gadgets, devices, and accessories'),
    ('Furniture', 'Office and home furniture'),
    ('Stationery', 'Writing supplies, notebooks, and paper');

INSERT INTO products (product_name, price, stock_quantity, category_id) VALUES
    ('Wireless Mouse', 25.50, 120, 1),
    ('Mechanical Keyboard', 85.00, 45, 1),
    ('Ergonomic Office Chair', 220.00, 15, 2),
    ('Standing Desk', 340.00, 8, 2),
    ('Gel Pen Pack (10x)', 9.99, 200, 3);

-- Step 4: READ Data (Querying)
-- 4a. View all products with category names (INNER JOIN)
SELECT
    p.product_id,
    p.product_name,
    p.price,
    p.stock_quantity,
    c.category_name
FROM products p
JOIN categories c ON p.category_id = c.category_id
ORDER BY p.price DESC;

-- 4b. Find products with stock lower than 50
SELECT product_name, price, stock_quantity
FROM products
WHERE stock_quantity < 50;

-- 4c. Category wise stock analysis
SELECT
    c.category_name,
    COUNT(p.product_id) AS total_products,
    SUM(p.stock_quantity) AS total_units_in_stock,
    AVG(p.price) AS average_price
FROM categories c
LEFT JOIN products p ON c.category_id = p.category_id
GROUP BY c.category_id;

-- Step 5: UPDATE Data
-- Apply 10% discount to all products priced over $100
UPDATE products
SET price = ROUND(price * 0.90, 2)
WHERE price > 100.00;

-- Verify the update
SELECT product_name, price FROM products WHERE price > 90.00;

-- Step 6: DELETE Specific Rows
DELETE FROM products
WHERE product_name = 'Gel Pen Pack (10x)';

-- Step 7: Verify final table status
SELECT * FROM products;

-- Step 8: Clean up (DROP)
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS categories;
DROP DATABASE IF EXISTS store_db;
```

---

## 5. MySQL Workbench Practical Tips & Troubleshooting

1. **Viewing Data Visually Without SQL**:
   - In the left **Schemas** pane, hover over any table and click the small **Table/Grid icon** on the right side of the table name.
   - Workbench executes `SELECT * FROM schema.table LIMIT 1000;` automatically and loads a live, editable grid. You can double-click cells, edit values directly, and click **Apply** at the bottom right to execute visual updates.
2. **Exporting Query Results**:
   - Above the query result grid, click the **Export** button (disk icon with arrow). You can save results directly to `.csv`, `.tsv`, `.json`, or `.xml` formats.
3. **Explaining Query Execution (Performance)**:
   - Click the **Execution Plan** tab in the result pane or run `EXPLAIN SELECT ...` to see whether MySQL performs an indexed lookup or an expensive full-table scan.
4. **Refreshing Schema Tree**:
   - If you create or drop a database/table via SQL and it doesn't immediately show up in the Navigator list, click the **Refresh icon** (circular arrow) next to the "SCHEMAS" title.
