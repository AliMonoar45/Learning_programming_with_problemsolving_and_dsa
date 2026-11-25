# Step-by-Step Guide: Python Virtual Environment (`venv`) & MySQL Setup

Isolating your project dependencies in a Python virtual environment (`venv`) keeps your MySQL driver packages clean and prevents version conflicts across projects. Follow these steps in **PowerShell** (Windows) or **Bash** (Linux/macOS/Git Bash) to create, activate, and use a `venv` with MySQL.

---

## Prerequisites
* **Python 3.8+** installed and added to your system PATH.
* A running **MySQL Server** instance (local or remote) with a valid username, password, and database.

---

## Step 1: Navigate to Your Project Folder
Open your terminal and move into your project directory (or create a new one).

**PowerShell & Bash:**
```bash
mkdir my_mysql_project
cd my_mysql_project
```

---

## Step 2: Create the Virtual Environment
Generate an isolated `venv` folder inside your project directory.

**PowerShell (Windows):**
```powershell
python -m venv venv
```

**Bash (Linux / macOS):**
```bash
python3 -m venv venv
```

---

## Step 3: Activate the Virtual Environment
Activating routes `python` and `pip` commands to your isolated folder. You will see `(venv)` appear before your terminal prompt. *(You must repeat this step every time you open a new terminal session.)*

**PowerShell (Windows):**
```powershell
.\venv\Scripts\Activate.ps1
```
> **Note:** If PowerShell blocks the script with an execution policy error, run the following command once, then retry activating:
> ```powershell
> Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
> ```

**Bash (Linux / macOS):**
```bash
source venv/bin/activate
```

**Git Bash (Windows):**
```bash
source venv/Scripts/activate
```

---

## Step 4: Install the Official MySQL Connector
With `(venv)` active, upgrade `pip` and install `mysql-connector-python` (the official Oracle MySQL driver, which requires no external C compiler).

**PowerShell & Bash:**
```bash
python -m pip install --upgrade pip
pip install mysql-connector-python
```

---

## Step 5: Connect and Test MySQL Inside the `venv`
Create a file named `test_db.py` in your project folder to verify the connection:

```python
import mysql.connector

conn = mysql.connector.connect(
    host="localhost",
    user="your_username",
    password="your_password",
    database="your_database"
)

cursor = conn.cursor()
cursor.execute("SELECT VERSION();")
version = cursor.fetchone()
print("Connected to MySQL version:", version[0])

cursor.close()
conn.close()
```

Run the script while `(venv)` is active:
```bash
python test_db.py
```

---

## Step 6: Save Dependencies and Deactivate
Freeze your installed packages into a `requirements.txt` file so you can recreate the environment later, then exit the `venv`.

**PowerShell & Bash:**
```bash
pip freeze > requirements.txt
deactivate
```

*(To reinstall dependencies on another machine later, activate a fresh `venv` and run `pip install -r requirements.txt`.)*