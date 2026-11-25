# Module 2.5 Assignment: Database Fundamentals, Keys & MySQL Data Types

---

## Question 1: What is the Difference Between Data and Information?

### 1.1 What is Data?
**Data** consists of raw, unorganized, and unprocessed facts, figures, numbers, symbols, observations, or words without any contextual meaning. On its own, raw data cannot be directly used to make decisions because it lacks context, relevance, and structure.

- **Characteristics of Data**:
  - It is in atomic and raw form.
  - It does not convey any clear meaning or intent by itself.
  - It serves as the primary input for data processing systems.
- **Examples**:
  - `101`, `"Rahim"`, `88`, `92`, `79`
  - `2026-11-12`, `1450.50`, `"TXN982"`

---

### 1.2 What is Information?
**Information** is data that has been collected, processed, organized, structured, and interpreted within a specific context so that it becomes meaningful, understandable, and useful for decision-making.

- **Characteristics of Information**:
  - It is structured, organized, and contextualized.
  - It conveys clear meaning and significance.
  - It serves as the output of a data processing system.
- **Examples**:
  - *"Student ID 101, Rahim, achieved an average exam score of 86.33%."*
  - *"On 12-Nov-2026, customer TXN982 completed a payment of $1,450.50."*

---

### 1.3 The Data-to-Information Processing Pipeline

```
+---------------+      +---------------------------------+      +--------------------+
|   RAW DATA    | ---> |           PROCESSING            | ---> |    INFORMATION     |
| (Input Facts) |      | (Filter, Sort, Aggregate, Join) |      | (Meaningful Output)|
+---------------+      +---------------------------------+      +--------------------+
```

---

### 1.4 Comparison Table: Data vs. Information

| Feature / Metric | Data | Information |
| :--- | :--- | :--- |
| **Definition** | Raw, unformatted, and unprocessed facts and symbols. | Processed, organized, and contextualized data. |
| **Meaning** | Lacks inherent meaning or context on its own. | Carries explicit meaning and context. |
| **Form** | Unstructured or semi-structured raw inputs. | Structured, formatted, and readable output. |
| **Role in Systems** | Serves as the **Input** to a system. | Serves as the **Output** of a system. |
| **Dependency** | Independent; does not depend on information. | Dependent; cannot exist without underlying data. |
| **Decision-Making** | Cannot be directly used for business decisions. | Directly aids in decision-making and strategic planning. |
| **Level of Abstraction** | Low-level entity. | High-level, value-added entity. |
| **Real-World Example** | `"Dhaka"`, `32`, `"Celsius"` | *"The current temperature in Dhaka is 32°C."* |

---

## Question 2: Primary Key, Composite Primary Key, and Foreign Key

Keys are fundamental building blocks in an RDBMS. They enforce **entity integrity** and **referential integrity**, ensuring records can be uniquely identified and tables can be reliably connected.

---

### 2.1 Primary Key (PK)

#### Definition
A **Primary Key** is a column (or a set of columns) in a relational table that **uniquely identifies** each individual row or record in that table.

#### Rules & Characteristics:
1. **Uniqueness**: Every value in the primary key column must be distinct across all rows.
2. **Not Null**: A primary key column can **never** contain a `NULL` value.
3. **Single Key per Table**: Each table can have **only one** primary key constraint.
4. **Immutability**: Primary key values should ideally never change once assigned.

#### SQL Example:
```sql
CREATE TABLE students (
    student_id INT AUTO_INCREMENT PRIMARY KEY, -- Primary Key uniquely identifies each student
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE
);

-- Valid Insert:
INSERT INTO students (first_name, last_name, email)
VALUES ('Tanvir', 'Ahmed', 'tanvir@example.com');

-- Invalid Insert (Will fail: Primary key student_id cannot be duplicate or NULL):
-- INSERT INTO students (student_id, first_name, email) VALUES (1, 'Duplicate', 'dup@example.com');
```

---

### 2.2 Composite Primary Key

#### Definition
A **Composite Primary Key** (also called a Compound Key) is a primary key that consists of **two or more columns** combined together to uniquely identify a record in a table.

#### When is it Used?
A composite primary key is used when no single column in a table can guarantee uniqueness on its own, but the **combination** of two or more columns is always unique. This is especially common in **Junction / Bridge tables** representing **Many-to-Many (N:M)** relationships.

#### Rules & Characteristics:
1. Individual columns within the composite key **can have duplicate values across different rows**.
2. However, the **combined tuple of values** across those columns must be strictly unique for every row.
3. None of the columns participating in the composite key can contain `NULL`.

#### SQL Example:
Consider a university system where a student can enroll in multiple courses, and a course can have multiple students enrolled:

```sql
CREATE TABLE course_enrollments (
    student_id INT NOT NULL,
    course_id INT NOT NULL,
    enrollment_date DATE NOT NULL,
    grade VARCHAR(2),
    
    -- Composite Primary Key made of (student_id + course_id)
    PRIMARY KEY (student_id, course_id)
);

-- Valid Inserts:
INSERT INTO course_enrollments (student_id, course_id, enrollment_date, grade)
VALUES 
    (101, 1, '2026-01-10', 'A'), -- Student 101 in Course 1
    (101, 2, '2026-01-10', 'B'), -- Student 101 in Course 2 (Allowed: different course_id)
    (102, 1, '2026-01-11', 'A'); -- Student 102 in Course 1 (Allowed: different student_id)

-- Invalid Insert (Will FAIL with duplicate entry error):
-- Student 101 is ALREADY enrolled in Course 1:
-- INSERT INTO course_enrollments (student_id, course_id, enrollment_date) VALUES (101, 1, '2026-02-01');
```

---

### 2.3 Foreign Key (FK)

#### Definition
A **Foreign Key** is a column (or set of columns) in one table (the **Child Table**) that refers to the **Primary Key** (or a unique key) of another table (the **Parent Table**).

#### Purpose:
The primary purpose of a foreign key is to enforce **Referential Integrity**, ensuring that relationships between tables remain consistent and preventing invalid data from being inserted or referenced.

#### Rules & Characteristics:
1. A foreign key can contain **duplicate values** (e.g., multiple employees working in the same department).
2. A foreign key can contain `NULL` values (unless explicitly marked `NOT NULL`), indicating an unassigned relationship.
3. You cannot insert a value in the child table's foreign key column unless that value already exists in the parent table's primary key column.
4. **Referential Actions**:
   - `ON DELETE CASCADE`: Deleting a parent row automatically deletes all matching child rows.
   - `ON DELETE SET NULL`: Deleting a parent row sets the foreign key in child rows to `NULL`.
   - `ON DELETE RESTRICT` / `NO ACTION`: Prevents the parent row from being deleted if child rows reference it.

#### SQL Example:
```sql
-- 1. PARENT TABLE
CREATE TABLE departments (
    dept_id INT AUTO_INCREMENT PRIMARY KEY, -- Referenced Primary Key
    dept_name VARCHAR(50) NOT NULL
);

-- 2. CHILD TABLE
CREATE TABLE employees (
    emp_id INT AUTO_INCREMENT PRIMARY KEY,
    emp_name VARCHAR(100) NOT NULL,
    dept_id INT, -- Foreign Key column
    
    CONSTRAINT fk_emp_dept 
        FOREIGN KEY (dept_id) 
        REFERENCES departments(dept_id)
        ON UPDATE CASCADE 
        ON DELETE SET NULL
);

-- Insert Parent Records:
INSERT INTO departments (dept_id, dept_name) VALUES 
    (1, 'Software Engineering'),
    (2, 'Quality Assurance');

-- Insert Valid Child Records:
INSERT INTO employees (emp_name, dept_id) VALUES 
    ('Sadia Islam', 1),   -- References existing dept_id = 1
    ('Mehedi Hasan', 2);  -- References existing dept_id = 2

-- Invalid Insert (Will FAIL with Foreign Key constraint violation):
-- dept_id = 99 does NOT exist in the departments table!
-- INSERT INTO employees (emp_name, dept_id) VALUES ('Ghost Employee', 99);
```

---

## Question 3: Five Numeric Data Types of MySQL

MySQL provides a comprehensive set of numeric data types, categorized into **Exact Integers**, **Fixed-Point Decimals**, and **Floating-Point Numbers**. Here are five widely used numeric data types:

---

### 1. `TINYINT`
- **Category**: Exact Integer.
- **Storage Size**: 1 Byte (8 bits).
- **Supported Range**:
  - **Signed** (default): \(-128\) to \(127\)
  - **Unsigned** (`TINYINT UNSIGNED`): \(0\) to \(255\)
- **Best Used For**:
  - Small range numbers such as human age, order status codes, calendar month numbers (`1` to `12`), or boolean flags (`TINYINT(1)` where `0 = FALSE` and `1 = TRUE`).
- **Example**:
  ```sql
  is_active TINYINT(1) DEFAULT 1,
  user_age TINYINT UNSIGNED
  ```

---

### 2. `INT` (or `INTEGER`)
- **Category**: Exact Integer.
- **Storage Size**: 4 Bytes (32 bits).
- **Supported Range**:
  - **Signed** (default): \(-2,147,483,648\) to \(2,147,483,647\) (approx. \(\pm 2.14\) billion)
  - **Unsigned** (`INT UNSIGNED`): \(0\) to \(4,294,967,295\) (approx. \(4.29\) billion)
- **Best Used For**:
  - Standard primary keys (`AUTO_INCREMENT`), product inventory counters, user IDs, page views, and standard counting numbers.
- **Example**:
  ```sql
  student_id INT AUTO_INCREMENT PRIMARY KEY,
  view_count INT UNSIGNED DEFAULT 0
  ```

---

### 3. `BIGINT`
- **Category**: Exact Integer.
- **Storage Size**: 8 Bytes (64 bits).
- **Supported Range**:
  - **Signed** (default): \(-9,223,372,036,854,775,808\) to \(9,223,372,036,854,775,807\)
  - **Unsigned** (`BIGINT UNSIGNED`): \(0\) to \(18,446,744,073,709,551,615\)
- **Best Used For**:
  - Massive-scale IDs (e.g., social media post IDs on platforms like Facebook/Twitter/YouTube), global transaction IDs, tracking global financial accounts, or high-volume server log sequences where `INT` might overflow.
- **Example**:
  ```sql
  transaction_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  global_user_id BIGINT NOT NULL
  ```

---

### 4. `DECIMAL(M, D)` (or `NUMERIC`)
- **Category**: Exact Fixed-Point Numeric.
- **Storage Size**: Variable (depends on precision `M` and scale `D`).
- **Parameters**:
  - `M` (Precision): Total number of significant digits (range `1` to `65`, default is `10`).
  - `D` (Scale): Number of digits after the decimal point (range `0` to `30`, default is `0`).
- **Characteristics**:
  - Unlike `FLOAT` or `DOUBLE`, `DECIMAL` stores numbers as **exact numeric values** with zero floating-point rounding errors.
- **Best Used For**:
  - Financial, banking, monetary calculations, currency values, payroll salaries, and tax rates where accuracy is mission-critical.
- **Example**:
  ```sql
  -- Supports numbers from -99999999.99 to 99999999.99
  account_balance DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
  tax_rate DECIMAL(5, 4) NOT NULL -- e.g., 0.0750 (7.5%)
  ```

---

### 5. `FLOAT` / `DOUBLE`
- **Category**: Approximate Floating-Point Numeric.
- **Storage Size**:
  - `FLOAT`: 4 Bytes (single precision, accurate to approx. 7 decimal digits).
  - `DOUBLE`: 8 Bytes (double precision, accurate to approx. 15 decimal digits).
- **Characteristics**:
  - Stored in IEEE standard binary floating-point representation.
  - Very fast for scientific computation, but can introduce minor rounding discrepancies.
- **Best Used For**:
  - Scientific measurements, GPS coordinates (latitude/longitude), temperature readings, percentages, and statistical data where absolute precision to the last cent is not required.
- **Example**:
  ```sql
  latitude DOUBLE NOT NULL,
  longitude DOUBLE NOT NULL,
  sensor_reading FLOAT
  ```

---

### Summary Table: Five MySQL Numeric Types

| Data Type | Storage Size | Signed Range | Unsigned Range | Ideal Use Cases |
| :--- | :--- | :--- | :--- | :--- |
| **`TINYINT`** | 1 Byte | \(-128\) to \(127\) | \(0\) to \(255\) | Age, flags, boolean status (`0`/`1`), month numbers. |
| **`INT`** | 4 Bytes | \(\approx -2.14 \times 10^9\) to \(+2.14 \times 10^9\) | \(0\) to \(\approx 4.29 \times 10^9\) | Standard IDs, primary keys, inventory quantities. |
| **`BIGINT`** | 8 Bytes | \(\approx -9.22 \times 10^{18}\) to \(+9.22 \times 10^{18}\) | \(0\) to \(\approx 1.84 \times 10^{19}\) | High-volume IDs (Twitter/YouTube), global transaction IDs. |
| **`DECIMAL(M,D)`**| Variable | Exact values defined by \(M\) and \(D\) | Exact non-negative values | Currency, banking, salary, tax rates (no rounding loss). |
| **`DOUBLE`** | 8 Bytes | \(\approx \pm 1.79 \times 10^{308}\) | \(\approx 0\) to \(1.79 \times 10^{308}\) | Scientific data, GPS latitude/longitude, physics simulations. |

---

### Comprehensive MySQL Code Demonstration
Here is an executable SQL script showcasing all 5 numeric data types and the 3 types of keys:

```sql
-- Create a demonstration database
CREATE DATABASE IF NOT EXISTS module2_5_demo;
USE module2_5_demo;

-- 1. Demonstrating Primary Key & Numeric Types (INT, DECIMAL, TINYINT, DOUBLE)
CREATE TABLE products (
    product_id INT AUTO_INCREMENT PRIMARY KEY,         -- INT (Primary Key)
    product_name VARCHAR(100) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,                     -- DECIMAL (Exact currency)
    weight_kg DOUBLE NOT NULL,                         -- DOUBLE (Approximate measurement)
    min_age_limit TINYINT UNSIGNED DEFAULT 0,          -- TINYINT (Small range 0-255)
    is_discontinued TINYINT(1) DEFAULT 0               -- TINYINT (Boolean flag)
);

-- 2. Demonstrating BIGINT & Foreign Key
CREATE TABLE orders (
    order_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY, -- BIGINT (Large scale ID)
    customer_id INT NOT NULL,
    order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Demonstrating Composite Primary Key & Foreign Keys in Junction Table
CREATE TABLE order_details (
    order_id BIGINT UNSIGNED NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL CHECK (quantity > 0),
    unit_price DECIMAL(10, 2) NOT NULL,
    
    -- Composite Primary Key: Combination of (order_id + product_id)
    PRIMARY KEY (order_id, product_id),
    
    -- Foreign Key references
    CONSTRAINT fk_order FOREIGN KEY (order_id) REFERENCES orders(order_id) ON DELETE CASCADE,
    CONSTRAINT fk_product FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE RESTRICT
);
```
