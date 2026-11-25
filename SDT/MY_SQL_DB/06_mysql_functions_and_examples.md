# Comprehensive Guide: MySQL Built-in Functions & Practical Examples

---

## 1. Introduction to MySQL Functions

### 1.1 What is a MySQL Function?
A **Function** in MySQL is a pre-defined, reusable routine that accepts one or more input parameters, performs specific processing or calculations, and returns a single output value.

### 1.2 Two Major Categories of MySQL Functions
1. **Scalar (Single-Row) Functions**:
   - Operate on individual rows independently.
   - Return **one value for every row** processed.
   - Examples: `UPPER()`, `ROUND()`, `NOW()`, `CONCAT()`.
2. **Aggregate (Group / Multi-Row) Functions**:
   - Operate across multiple rows of a column or table.
   - Return a **single summarized value** for the entire group.
   - Examples: `COUNT()`, `SUM()`, `AVG()`, `MIN()`, `MAX()`.

```
Scalar Function:     [ Row 1 ] ----> Function ----> Output 1
                     [ Row 2 ] ----> Function ----> Output 2

Aggregate Function:  [ Row 1 ] 
                     [ Row 2 ] ----> Function ----> Single Summary Output
                     [ Row 3 ]
```

---

## 2. String Functions

String functions manipulate, format, search, and extract character and text data.

| Function | Syntax | Description | Example |
| :--- | :--- | :--- | :--- |
| `CONCAT()` | `CONCAT(s1, s2, ...)` | Concatenates two or more strings into one. | `CONCAT('John', ' ', 'Doe')` $\rightarrow$ `'John Doe'` |
| `CONCAT_WS()` | `CONCAT_WS(sep, s1, s2, ...)` | Concatenates with a custom separator (skips NULLs). | `CONCAT_WS('-', '2026', '11', '19')` $\rightarrow$ `'2026-11-19'` |
| `UPPER()` / `UCASE()` | `UPPER(str)` | Converts text to uppercase. | `UPPER('phitron')` $\rightarrow$ `'PHITRON'` |
| `LOWER()` / `LCASE()` | `LOWER(str)` | Converts text to lowercase. | `LOWER('DATABASE')` $\rightarrow$ `'database'` |
| `LENGTH()` | `LENGTH(str)` | Returns byte length of string. | `LENGTH('Hello')` $\rightarrow$ `5` |
| `CHAR_LENGTH()` | `CHAR_LENGTH(str)` | Returns number of characters (multi-byte safe). | `CHAR_LENGTH('Database')` $\rightarrow$ `8` |
| `SUBSTRING()` | `SUBSTRING(str, start, len)` | Extracts substring starting at 1-based index. | `SUBSTRING('Bangladesh', 1, 6)` $\rightarrow$ `'Bangla'` |
| `LEFT()` / `RIGHT()` | `LEFT(str, n)` / `RIGHT(str, n)` | Extracts `n` characters from the left/right side. | `LEFT('MySQL', 2)` $\rightarrow$ `'My'`, `RIGHT('MySQL', 3)` $\rightarrow$ `'SQL'` |
| `TRIM()` | `TRIM(str)` | Removes leading and trailing spaces. | `TRIM('  SQL  ')` $\rightarrow$ `'SQL'` |
| `LTRIM()` / `RTRIM()` | `LTRIM(str)` / `RTRIM(str)` | Removes only leading / trailing spaces. | `LTRIM('  SQL')` $\rightarrow$ `'SQL'` |
| `REPLACE()` | `REPLACE(str, from, to)` | Replaces occurrences of a substring. | `REPLACE('abc_test', 'test', 'demo')` $\rightarrow$ `'abc_demo'` |
| `REVERSE()` | `REVERSE(str)` | Reverses the characters of a string. | `REVERSE('MySQL')` $\rightarrow$ `'LQSyM'` |
| `LPAD()` / `RPAD()` | `LPAD(str, len, pad)` | Pads string to a length from left/right. | `LPAD('45', 5, '0')` $\rightarrow$ `'00045'` |
| `LOCATE()` / `INSTR()`| `LOCATE(sub, str)` | Returns 1-based index position of substring. | `LOCATE('cat', 'education')` $\rightarrow$ `4` |

### Practical String Examples:
```sql
-- 1. Create a formatted full name and username
SELECT 
    CONCAT(first_name, ' ', last_name) AS full_name,
    LOWER(CONCAT(LEFT(first_name, 1), last_name)) AS auto_username
FROM employees;

-- 2. Clean dirty user input with TRIM & UPPER
SELECT 
    UPPER(TRIM(city)) AS cleaned_city
FROM customers;

-- 3. Mask sensitive customer phone numbers (keep only last 4 digits)
SELECT 
    customer_name,
    CONCAT('******', RIGHT(phone_number, 4)) AS masked_phone
FROM customers;
```

---

## 3. Mathematical & Numeric Functions

Used for calculations, financial rounding, absolute differences, and random number generation.

| Function | Syntax | Description | Example |
| :--- | :--- | :--- | :--- |
| `ROUND()` | `ROUND(num, decimals)` | Rounds to nearest value with decimal places. | `ROUND(45.786, 2)` $\rightarrow$ `45.79`, `ROUND(45.2)` $\rightarrow$ `45` |
| `TRUNCATE()` | `TRUNCATE(num, decimals)` | Chops off decimals without rounding. | `TRUNCATE(45.786, 2)` $\rightarrow$ `45.78` |
| `CEIL()` / `CEILING()`| `CEIL(num)` | Smallest integer greater than or equal to number. | `CEIL(12.1)` $\rightarrow$ `13`, `CEIL(-12.8)` $\rightarrow$ `-12` |
| `FLOOR()` | `FLOOR(num)` | Largest integer less than or equal to number. | `FLOOR(12.9)` $\rightarrow$ `12`, `FLOOR(-12.1)` $\rightarrow$ `-13` |
| `ABS()` | `ABS(num)` | Returns the positive absolute value. | `ABS(-50.25)` $\rightarrow$ `50.25` |
| `MOD()` / `%` | `MOD(n, m)` or `n % m` | Returns the remainder of division. | `MOD(17, 5)` $\rightarrow$ `2` |
| `POW()` / `POWER()` | `POWER(base, exp)` | Raises base to the specified exponent power. | `POWER(2, 3)` $\rightarrow$ `8` |
| `SQRT()` | `SQRT(num)` | Calculates square root. | `SQRT(64)` $\rightarrow$ `8` |
| `RAND()` | `RAND()` | Returns random floating number between 0 and 1. | `FLOOR(1 + RAND() * 100)` (Random 1-100) |
| `SIGN()` | `SIGN(num)` | Returns `-1` for negative, `0` for zero, `1` for positive. | `SIGN(-35)` $\rightarrow$ `-1` |

### Practical Numeric Examples:
```sql
-- 1. Calculate price after a 15% discount rounded to 2 decimal places
SELECT 
    product_name,
    price,
    ROUND(price * 0.85, 2) AS discounted_price,
    FLOOR(price * 0.85) AS rounded_down_price
FROM products;

-- 2. Select a random winner from active users
SELECT user_id, user_name 
FROM users 
WHERE status = 'Active' 
ORDER BY RAND() 
LIMIT 1;

-- 3. Check odd/even user IDs using MOD
SELECT 
    user_id,
    user_name,
    IF(MOD(user_id, 2) = 0, 'Even ID', 'Odd ID') AS id_type
FROM users;
```

---

## 4. Date and Time Functions

Crucial for timestamps, calculating age/tenure, business reporting, and filtering by date intervals.

### 4.1 Current Date and Time
```sql
SELECT NOW();               -- Current Date and Time (e.g., '2026-11-19 21:00:45')
SELECT CURRENT_TIMESTAMP(); -- Synonym for NOW()
SELECT CURDATE();           -- Current Date only (e.g., '2026-11-19')
SELECT CURTIME();           -- Current Time only (e.g., '21:00:45')
```

### 4.2 Extracting Date Components
| Function | Description | Example (`'2026-11-19 21:00:45'`) | Output |
| :--- | :--- | :--- | :--- |
| `YEAR(date)` | Returns 4-digit year. | `YEAR('2026-11-19')` | `2026` |
| `MONTH(date)` | Returns month number (1 - 12). | `MONTH('2026-11-19')` | `11` |
| `MONTHNAME(date)` | Returns month name. | `MONTHNAME('2026-11-19')` | `'November'` |
| `DAY(date)` | Returns day of the month (1 - 31). | `DAY('2026-11-19')` | `19` |
| `DAYNAME(date)` | Returns day of the week. | `DAYNAME('2026-11-19')` | `'Thursday'` |
| `DAYOFWEEK(date)` | 1 = Sunday, 2 = Monday, ..., 7 = Saturday. | `DAYOFWEEK('2026-11-19')` | `5` |
| `HOUR(time)` | Extracts hour (0 - 23). | `HOUR('21:00:45')` | `21` |
| `MINUTE(time)` | Extracts minute (0 - 59). | `MINUTE('21:00:45')` | `0` |
| `SECOND(time)` | Extracts second (0 - 59). | `SECOND('21:00:45')` | `45` |

### 4.3 Date Arithmetic & Difference
- `DATEDIFF(date1, date2)`: Returns $(date1 - date2)$ in number of days.
- `DATE_ADD(date, INTERVAL expr unit)`: Adds time to a date.
- `DATE_SUB(date, INTERVAL expr unit)`: Subtracts time from a date.

```sql
-- Difference between two dates in days:
SELECT DATEDIFF('2026-12-01', '2026-11-19'); -- Returns: 12 days

-- Add 30 days to current date:
SELECT DATE_ADD(CURDATE(), INTERVAL 30 DAY);

-- Add 3 months:
SELECT DATE_ADD(CURDATE(), INTERVAL 3 MONTH);

-- Subtract 1 year:
SELECT DATE_SUB(CURDATE(), INTERVAL 1 YEAR);
```

### 4.4 Date Formatting (`DATE_FORMAT`)
Formats a date value into custom string formats according to format specifiers:
- `%Y`: 4-digit year (`2026`), `%y`: 2-digit year (`26`)
- `%M`: Month name (`November`), `%m`: 2-digit month (`11`), `%b`: Short month (`Nov`)
- `%D`: Day with English suffix (`19th`), `%d`: 2-digit day (`19`)
- `%W`: Weekday name (`Thursday`), `%a`: Short weekday (`Thu`)
- `%h` / `%H`: 12-hour / 24-hour hour, `%i`: Minutes, `%s`: Seconds, `%p`: AM/PM

```sql
-- Returns: 'Thursday, 19th November 2026'
SELECT DATE_FORMAT(NOW(), '%W, %D %M %Y');

-- Returns: '19-11-2026 09:00:45 PM'
SELECT DATE_FORMAT(NOW(), '%d-%m-%Y %h:%i:%s %p');
```

### Practical Date Example: Calculate Exact Age & Work Tenure
```sql
SELECT 
    emp_name,
    birthday,
    hire_date,
    -- Calculate employee age in years
    TIMESTAMPDIFF(YEAR, birthday, CURDATE()) AS age_in_years,
    -- Calculate tenure at company in years and months
    TIMESTAMPDIFF(YEAR, hire_date, CURDATE()) AS tenure_years
FROM Employee;
```

---

## 5. Aggregate (Group) Functions

Aggregate functions perform calculations on multiple values in a column and return a single summary value. They ignore `NULL` values (except `COUNT(*)`).

| Function | Syntax | Description | Example |
| :--- | :--- | :--- | :--- |
| `COUNT()` | `COUNT(col)` / `COUNT(*)` | Counts total rows or non-null values. | `COUNT(*)`, `COUNT(DISTINCT dept_id)` |
| `SUM()` | `SUM(col)` | Returns total numerical sum. | `SUM(salary)` |
| `AVG()` | `AVG(col)` | Returns mathematical mean (average). | `AVG(salary)` |
| `MIN()` | `MIN(col)` | Returns minimum value. | `MIN(salary)` |
| `MAX()` | `MAX(col)` | Returns maximum value. | `MAX(salary)` |

### Practical Aggregate Examples with `GROUP BY` and `HAVING`:
```sql
-- 1. Basic Company-Wide Summary
SELECT 
    COUNT(*) AS total_staff,
    COUNT(DISTINCT designation) AS total_roles,
    ROUND(AVG(salary), 2) AS average_salary,
    MIN(salary) AS lowest_salary,
    MAX(salary) AS highest_salary,
    SUM(salary) AS total_monthly_payroll
FROM Employee;

-- 2. Department-Wise Summary with HAVING Filter
SELECT 
    designation,
    COUNT(*) AS employee_count,
    ROUND(AVG(salary), 2) AS avg_salary,
    SUM(salary) AS dept_payroll
FROM Employee
GROUP BY designation
HAVING employee_count >= 2
ORDER BY avg_salary DESC;
```

---

## 6. Control Flow & Conditional Functions

These functions allow "if-else" conditional decision-making logic directly inside SQL queries.

### 6.1 `IF(condition, true_value, false_value)`
Ternary operator: evaluates condition and returns true_value if true, otherwise false_value.
```sql
SELECT 
    emp_name,
    salary,
    IF(salary >= 50000, 'High Earner', 'Standard Earner') AS salary_tier
FROM Employee;
```

### 6.2 `IFNULL(expression, fallback_value)`
Returns `fallback_value` if the expression evaluates to `NULL`; otherwise returns the expression.
```sql
-- If commission_pct is NULL, display 0.00
SELECT 
    emp_name,
    salary,
    IFNULL(commission_pct, 0.00) AS commission
FROM Employee;
```

### 6.3 `COALESCE(val1, val2, val3, ...)`
Accepts multiple arguments and returns the **first non-null value** from the list.
```sql
-- Returns phone if available, else mobile, else email, else fallback text
SELECT 
    customer_name,
    COALESCE(home_phone, mobile_phone, email, 'No Contact Available') AS preferred_contact
FROM customers;
```

### 6.4 `NULLIF(val1, val2)`
Returns `NULL` if `val1 = val2`; otherwise returns `val1`. Often used to **prevent divide-by-zero errors**.
```sql
-- Safe division (prevents Error Code 1365: Division by 0)
SELECT 
    order_id,
    total_amount / NULLIF(total_items, 0) AS avg_item_price
FROM orders;
```

### 6.5 `CASE` Statement (Multi-branch Conditional Logic)
Allows complex multiple condition branching inside `SELECT`, `UPDATE`, or `ORDER BY`.

```sql
SELECT 
    emp_name,
    salary,
    CASE 
        WHEN salary >= 80000 THEN 'Grade A (Executive)'
        WHEN salary >= 50000 THEN 'Grade B (Senior)'
        WHEN salary >= 30000 THEN 'Grade C (Mid-Level)'
        ELSE 'Grade D (Entry-Level)'
    END AS employee_grade
FROM Employee;
```

---

## 7. Advanced & Utility Functions

### 7.1 Data Type Conversion: `CAST()` and `CONVERT()`
Converts a value from one data type to another (`SIGNED`, `UNSIGNED`, `CHAR`, `DATE`, `DATETIME`, `DECIMAL`).
```sql
-- Convert string to signed integer
SELECT CAST('2026' AS SIGNED) + 4; -- Returns: 2030

-- Convert integer to string/char
SELECT CONCAT('User ID: ', CAST(101 AS CHAR));

-- Convert string to date
SELECT CAST('2026-11-19' AS DATE);
```

### 7.2 System & Information Functions
```sql
SELECT DATABASE();         -- Name of current active database
SELECT USER();             -- Current connected MySQL user and host (e.g. root@localhost)
SELECT VERSION();          -- MySQL server version (e.g. 8.0.35)
SELECT LAST_INSERT_ID();   -- Auto-generated primary key ID generated by last INSERT
```

---

## 8. Complete Master Script: All Functions in Action

Copy and run this comprehensive script in MySQL Workbench to see every category of function executed together:

```sql
-- =====================================================================
-- MASTER DEMONSTRATION: MYSQL FUNCTIONS IN PRACTICE
-- =====================================================================

DROP DATABASE IF EXISTS functions_demo_db;
CREATE DATABASE functions_demo_db;
USE functions_demo_db;

-- 1. Create table
CREATE TABLE staff (
    staff_id INT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100),
    joining_date DATE NOT NULL,
    birth_date DATE NOT NULL,
    monthly_salary DECIMAL(10, 2) NOT NULL,
    bonus_pct DECIMAL(4, 2), -- Can be NULL
    department VARCHAR(50) NOT NULL
);

-- 2. Insert sample data
INSERT INTO staff 
    (first_name, last_name, email, joining_date, birth_date, monthly_salary, bonus_pct, department)
VALUES
    ('  tanvir ', 'ahmed  ', 'tanvir.cse@uni.edu', '2021-03-15', '1995-06-20', 65430.75, 0.10, 'Engineering'),
    ('ayesha', 'rahman', 'AYESHA@CORP.COM', '2023-08-01', '1998-12-05', 52000.00, NULL, 'Quality Assurance'),
    ('kamal', 'hossain', 'kamal.h@corp.com', '2020-01-10', '1992-04-18', 84900.50, 0.15, 'Engineering'),
    ('sadia', 'sultana', NULL, '2024-05-12', '2000-09-25', 38500.25, 0.05, 'Human Resources'),
    ('mehedi', 'hasan', 'mehedi@corp.com', '2022-11-20', '1997-02-14', 45000.00, NULL, 'Marketing');

-- =====================================================================
-- QUERY 1: String Functions & Data Cleaning
-- =====================================================================
SELECT 
    staff_id,
    -- Clean spaces, capitalize proper full name
    CONCAT(
        UPPER(LEFT(TRIM(first_name), 1)), LOWER(SUBSTRING(TRIM(first_name), 2)),
        ' ',
        UPPER(LEFT(TRIM(last_name), 1)), LOWER(SUBSTRING(TRIM(last_name), 2))
    ) AS formatted_name,
    -- Lowercase clean email
    LOWER(TRIM(COALESCE(email, 'no-email@corp.com'))) AS cleaned_email,
    -- Extract domain from email using SUBSTRING and LOCATE
    IF(email IS NOT NULL, SUBSTRING(email, LOCATE('@', email) + 1), 'N/A') AS email_domain
FROM staff;

-- =====================================================================
-- QUERY 2: Math & Conditional Calculations
-- =====================================================================
SELECT 
    CONCAT(TRIM(first_name), ' ', TRIM(last_name)) AS staff_name,
    monthly_salary,
    -- Rounding and ceiling
    ROUND(monthly_salary, 0) AS rounded_salary,
    -- Bonus calculation with IFNULL to prevent null multiplication
    ROUND(monthly_salary * IFNULL(bonus_pct, 0.00), 2) AS calculated_bonus,
    -- Total earnings
    ROUND(monthly_salary + (monthly_salary * IFNULL(bonus_pct, 0.00)), 2) AS total_pay,
    -- Categorization via CASE
    CASE 
        WHEN monthly_salary >= 70000 THEN 'Tier 1 (Senior)'
        WHEN monthly_salary >= 50000 THEN 'Tier 2 (Mid-Level)'
        ELSE 'Tier 3 (Junior)'
    END AS salary_tier
FROM staff;

-- =====================================================================
-- QUERY 3: Date/Time Calculations & Formatting
-- =====================================================================
SELECT 
    CONCAT(TRIM(first_name), ' ', TRIM(last_name)) AS staff_name,
    -- Beautiful human-readable date format
    DATE_FORMAT(joining_date, '%W, %M %d, %Y') AS formal_joining_date,
    -- Age calculation in years
    TIMESTAMPDIFF(YEAR, birth_date, CURDATE()) AS current_age,
    -- Service length in years
    TIMESTAMPDIFF(YEAR, joining_date, CURDATE()) AS years_of_service,
    -- Remaining days until next month anniversary
    DATEDIFF(DATE_ADD(CURDATE(), INTERVAL 30 DAY), CURDATE()) AS future_projection_days
FROM staff;

-- =====================================================================
-- QUERY 4: Group Aggregations
-- =====================================================================
SELECT 
    department,
    COUNT(*) AS total_employees,
    ROUND(AVG(monthly_salary), 2) AS department_avg_salary,
    MIN(monthly_salary) AS department_min_salary,
    MAX(monthly_salary) AS department_max_salary,
    ROUND(SUM(monthly_salary), 2) AS department_monthly_budget
FROM staff
GROUP BY department
ORDER BY department_monthly_budget DESC;
```
