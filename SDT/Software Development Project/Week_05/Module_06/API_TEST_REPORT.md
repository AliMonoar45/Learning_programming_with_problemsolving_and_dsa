# API & Swagger UI Test Report

**Project:** `Module_06` (FastAPI + SQLAlchemy + SQLite + JWT Auth)  
**Generated:** 2026-12-19  
**Python / Environment:** Python `3.15.1` (`.venv`), `fastapi==0.165.2`, `uvicorn==0.56.0`, `SQLAlchemy==2.1.10`, `pydantic==2.14.4`, `passlib==1.9.6`, `bcrypt==5.1.0`, `python-jose==3.5.0`, `python-multipart==0.0.37`  
**Workspace changes made:** **None.** All tests ran against an isolated copy of the `.py` files and `todosapp.db` in the scratch directory so your code and database were left completely untouched. Only this report file (`API_TEST_REPORT.md`) was created.

> **Live Browser Swagger UI Verification:**  
> Completed **both**:
> 1. **Live Chrome Swagger UI Testing** at `http://127.0.0.1:8008/docs` via Chrome DevTools MCP (isolated copy of the app and `todosapp.db` so your workspace files and database were untouched). See **Section 9** below for exact live UI observations, status codes, `Undocumented` badges, client-side validation blocks, and browser console logs.
> 2. **Full In-Process ASGI Matrix** (55 HTTP checks: 3 Swagger/OpenAPI + 52 endpoint tests) plus **5 direct `router/auth.py` helper checks** for complete edge-case coverage (Sections 3–5).

---

## 1. Executive Summary

- **Total endpoints discovered:** 7 (across [main.py](file:///d:/Phitron/SDT/Software%20Development%20Project/Week_05/Module_06/main.py) and [router/auth.py](file:///d:/Phitron/SDT/Software%20Development%20Project/Week_05/Module_06/router/auth.py))
- **Swagger UI & OpenAPI:** `GET /docs`, `GET /docs/oauth2-redirect`, and `GET /openapi.json` all return `200 OK`.
- **Total test cases executed:** 55 HTTP checks (3 Swagger/OpenAPI + 52 endpoint tests) + 5 auth helper tests
- **High-level verdict:** Basic CRUD and user creation/login *happy paths* work, **but there are 3 unhandled `500 Internal Server Error` crashes**, **3 auth/OAuth2 bugs** (including a broken token key typo `"acess_token"` and `200 OK` on failed login), **1 data-corruption edge case** (`PUT /edit/{id}` overwrites fields with `NULL`), **no route protection / Swagger Authorize button yet**, and several validation, consistency, and code-quality issues.

### Critical & High Severity Issues Found

| # | Severity | Location | Issue | Actual Behavior |
|---|---|---|---|---|
| 1 | **Critical** | `router/auth.py` (`POST /createuser`) | Duplicate `username` or `email` is not checked/handled | Crashes with **500 Internal Server Error** (`sqlite3.IntegrityError: UNIQUE constraint failed`) |
| 2 | **Critical** | `router/auth.py` (`POST /createuser`) | Passwords longer than 72 bytes crash `bcrypt` | Crashes with **500 Internal Server Error** (`ValueError: password cannot be longer than 72 bytes`) |
| 3 | **High** | `router/auth.py` (`POST /login`) | Returns typo `"acess_token"` instead of `"access_token"` | Breaks OAuth2 spec and Swagger UI's Authorize flow |
| 4 | **High** | `router/auth.py` (`POST /login`) | Failed login returns HTTP `200` with string `"Failed authentication"` | Should return **401 Unauthorized** with JSON detail |
| 5 | **High** | `main.py` (`PUT /edit/{todo_id}`) | Explicit `null` values overwrite columns with `NULL` | Sending `{"title": null, ...}` wipes existing data to `null` and returns `200 OK` |
| 6 | **High** | `main.py` + `router/auth.py` | `get_current_user` / `Oauth2_bearer` is not attached to any endpoint | All CRUD endpoints work without auth, `owner_id` is always `null`, and Swagger UI shows **no security scheme / Authorize padlock** |
| 7 | **High** | `router/auth.py` (`get_current_user`) | Bare `except:` catches everything and raises `404 "User not found"` | Invalid/expired tokens return `404` instead of `401 Unauthorized` |
| 8 | **High** | `router/auth.py` (`SECRET_KEY`) | Hardcoded JWT secret in source code (line 17) | Security risk if committed/shared |

---

## 2. Database Snapshot (Initial State, Read-Only Copy)

File: [todosapp.db](file:///d:/Phitron/SDT/Software%20Development%20Project/Week_05/Module_06/todosapp.db)

| Table | Row Count | Columns | Notes |
|---|---|---|---|
| `users` | 1 | `id` (PK, NOT NULL), `email`, `username`, `firstName`, `lastName`, `hash_password`, `is_active`, `role` | Seeded row: `id=1`, `username="johndoe"`, `email="john.doe@example.com"`, `is_active=1`, `role="user"`, bcrypt hash present (`$2b$12$...`). None of the non-PK columns have `NOT NULL`. |
| `todos` | 0 | `id` (PK, NOT NULL), `title`, `description`, `priority`, `completed`, `owner_id` (FK → `users.id`) | Empty initially. None of the non-PK columns have `NOT NULL`. |

> Note: `todos.owner_id` references `users.id`, and SQLite does not enforce foreign key constraints unless `PRAGMA foreign_keys = ON` is enabled.

---

## 3. Swagger UI & OpenAPI Schema Check

| Check | # | Method & Path | Status | Result |
|---|---|---|---|---|
| Load Swagger UI | 1 | `GET /docs` | `200 OK` | Returns Swagger UI HTML (`contains_swagger_ui=True`, length `>= 1000` bytes). |
| Load OpenAPI JSON | 2 | `GET /openapi.json` | `200 OK` | Valid OpenAPI schema with **7 paths**, title `"FastAPI"`, version `"0.1.0"`. |
| Load OAuth2 Redirect | 3 | `GET /docs/oauth2-redirect` | `200 OK` | Returns HTML callback page for Swagger OAuth2. |

### OpenAPI Summary
- **Tags:** None defined (`tags: null` on all 7 endpoints — all grouped under `default` in Swagger UI).
- **Security Schemes:** `null` (no `OAuth2PasswordBearer` lock icon appears in Swagger UI because no route depends on `get_current_user` / `Oauth2_bearer`).
- **Component Schemas:** `Body_login_user_login_post`, `CreateUsers`, `HTTPValidationError`, `Todo`, `TodoUpdate`, `ValidationError`.
- **Content Types:**
  - `POST /createuser`: `application/json`
  - `POST /login`: `application/x-www-form-urlencoded`
  - `POST /create/`: `application/json`
  - `PUT /edit/{todo_id}`: `application/json`
  - `GET /`, `GET /todo/{todo_id}`, `DELETE /delete/{todo_id}`: no request body

---

## 4. Full Endpoint Test Matrix (52 Endpoint Checks + 3 Swagger/OpenAPI Checks = 55 Total)

### 4.1 `GET /` — List All Todos

| # | Test Case | Status | Response / Result | Assessment |
|---|---|---|---|---|
| 1 | List all todos (empty DB) | `200` | `[]` | Pass |
| 2 | List todos after `POST /create/` | `200` | `[{"title": "Test Todo Valid", ..., "id": 1, "owner_id": null}]` | Pass (`owner_id` is `null` because auth isn't wired) |

### 4.2 `GET /todo/{todo_id}` — Get Todo by ID

| # | Test Case | Path | Status | Response Body | Assessment |
|---|---|---|---|---|---|
| 3 | Get `id=1` when DB is empty | `/todo/1` | `404` | `{"detail": "Todo not found!!!"}` | Pass |
| 4 | Get existing todo (`id=1`) | `/todo/1` | `200` | `{"title": "Test Todo Valid", ..., "id": 1, "owner_id": null}` | Pass |
| 5 | Non-existent `todo_id` (`99999`) | `/todo/99999` | `404` | `{"detail": "Todo not found!!!"}` | Pass |
| 6 | Negative `todo_id` (`-1`) | `/todo/-1` | `404` | `{"detail": "Todo not found!!!"}` | Pass (no `gt=0` Path constraint, returns 404 instead of 422) |
| 7 | Zero `todo_id` (`0`) | `/todo/0` | `404` | `{"detail": "Todo not found!!!"}` | Pass (same note as above) |
| 8 | Non-integer `todo_id` (`abc`) | `/todo/abc` | `422` | `int_parsing` error on `["path", "todo_id"]` | Pass |

### 4.3 `POST /create/` — Create Todo

| # | Test Case | Payload (summary) | Status | Response Body | Assessment |
|---|---|---|---|---|---|
| 9 | Valid todo (no auth) | `title="Test Todo Valid"`, `priority=3`, `completed=false` | `201` | `{"massage": "Todo created successfully "}` | Works, but **typo `"massage"` + trailing space**, and **no auth required** |
| 10 | Missing trailing slash (`POST /create`) | Same valid todo | `307` | Redirects to `http://127.0.0.1:8000/create/` | Warning: clients that don't preserve POST on redirect or use strict URLs may hit issues |
| 11 | Empty body `{}` | `{}` | `422` | 4 `missing` field errors (`title`, `description`, `priority`, `completed`) | Pass |
| 12 | `description` > 100 chars (101) | `"x" * 101` | `422` | `string_too_long` (`max_length: 100`) | Pass |
| 13 | `description` = 100 chars (boundary) | `"x" * 100`, `priority=1`, `completed=true` | `201` | `{"massage": "Todo created successfully "}` | Pass |
| 14 | `priority = 0` (violates `gt=0`) | `priority=0` | `422` | `greater_than` (`gt: 0`) | Pass |
| 15 | `priority = 6` (violates `lt=6`) | `priority=6` | `422` | `less_than` (`lt: 6`) | Pass |
| 16 | `priority = -5` | `priority=-5` | `422` | `greater_than` (`gt: 0`) | Pass |
| 17 | `priority` wrong type (`"high"`) | `priority="high"` | `422` | `int_parsing` | Pass |
| 18 | `completed` wrong type (`"maybe"`) | `completed="maybe"` | `422` | `bool_parsing` | Pass |
| 19 | Empty `title` and `description` (`""`) | `title=""`, `description=""` | `201` | `{"massage": "Todo created successfully "}` | **Issue:** No `min_length=1` validation; empty todos saved to DB |
| 20 | Extra unknown fields (`id=9999`, `owner_id=999`) | Includes `id` and `owner_id` | `201` | `{"massage": "Todo created successfully "}` | Silently ignored by default Pydantic config |
| 21 | Verify extra fields via `GET /` | *(no body)* | `200` | `{"id": 4, "title": "Extra Field Todo", "owner_id": null, ...}` | Confirms `id` auto-assigned & `owner_id` remained `null` |
| 22 | Malformed JSON body | `"{bad json"` | `422` | `json_invalid` | Pass |

### 4.4 `PUT /edit/{todo_id}` — Update Todo

| # | Test Case | Path & Payload | Status | Response Body | Assessment |
|---|---|---|---|---|---|
| 23 | Partial update (`title` only) | `/edit/1`, `{"title": "Test Todo Updated"}` | `200` | `{"message": "Todo updated successfully"}` | Pass (uses `"message"` correctly here, unlike `POST /create/`) |
| 24 | Full update | `/edit/1`, all 4 fields | `200` | `{"message": "Todo updated successfully"}` | Pass |
| 25 | Empty body `{}` | `/edit/1`, `{}` | `200` | `{"message": "Todo updated successfully"}` | Minor issue: reports updated even though nothing changed |
| 26 | Explicit `null` values | `/edit/1`, `{"title": null, "description": null, "priority": null, "completed": null}` | `200` | `{"message": "Todo updated successfully"}` | **Bug:** Overwrote all 4 columns with `NULL` in SQLite! |
| 27 | Verify state after explicit `null` update | `GET /todo/1` | `200` | `{"title": null, "description": null, "completed": null, "priority": null, "id": 1, "owner_id": null}` | Confirms data corruption from `exclude_unset=True` without filtering `None` |
| 28 | `priority = 0` | `/edit/1`, `{"priority": 0}` | `422` | `greater_than` (`gt: 0`) | Pass |
| 29 | `priority = 6` | `/edit/1`, `{"priority": 6}` | `422` | `less_than` (`lt: 6`) | Pass |
| 30 | `description` > 100 chars | `/edit/1`, `"y" * 101` | `422` | `string_too_long` (`max_length: 100`) | Pass |
| 31 | `completed` wrong type (`"notabool"`) | `/edit/1`, `{"completed": "notabool"}` | `422` | `bool_parsing` | Pass |
| 32 | Non-existent `todo_id` (`99999`) | `/edit/99999`, `{"title": "Nope"}` | `404` | `{"detail": "Todo not found!!!"}` | Pass |
| 33 | Non-integer `todo_id` (`abc`) | `/edit/abc`, `{"title": "Nope"}` | `422` | `int_parsing` | Pass |

### 4.5 `DELETE /delete/{todo_id}` — Delete Todo

| # | Test Case | Path | Status | Response Body | Assessment |
|---|---|---|---|---|---|
| 34 | Delete existing todo (`id=1`) | `/delete/1` | `200` | `{"message": "Todo deleted successfully"}` | Pass (note: no auth required) |
| 35 | Delete already deleted todo (`id=1`) | `/delete/1` | `404` | `{"detail": "Todo not found!!!"}` | Pass |
| 36 | Non-existent `todo_id` (`99999`) | `/delete/99999` | `404` | `{"detail": "Todo not found!!!"}` | Pass |
| 37 | Non-integer `todo_id` (`abc`) | `/delete/abc` | `422` | `int_parsing` | Pass |

### 4.6 `POST /createuser` — Register User

| # | Test Case | Payload (summary) | Status | Response Body / Exception | Assessment |
|---|---|---|---|---|---|
| 38 | Valid new user | `qa_tester_01` / `qa.tester@example.com` | `201` | `{"massage": "User created successfully "}` | Works, but **typo `"massage"` + trailing space** |
| 39 | Duplicate `username` (`johndoe`) | Existing username, new email | **`500`** | `Internal Server Error` (`IntegrityError: UNIQUE constraint failed: users.username`) | **Critical bug** — should return `400` or `409 Conflict` |
| 40 | Duplicate `email` (`john.doe@example.com`) | Existing email, new username | **`500`** | `Internal Server Error` (`IntegrityError: UNIQUE constraint failed: users.email`) | **Critical bug** — should return `400` or `409 Conflict` |
| 41 | Invalid email format (`"not-an-email"`) | `email="not-an-email"` | `201` | `{"massage": "User created successfully "}` | **Issue:** No `EmailStr` validation; saved into DB |
| 42 | Password > 72 bytes (100 chars) | `"a" * 100` | **`500`** | `Internal Server Error` (`ValueError: password cannot be longer than 72 bytes, truncate manually if necessary`) | **Critical bug** — `bcrypt` limit unhandled; no `max_length=72` validation |
| 43 | Empty body `{}` | `{}` | `422` | 6 `missing` field errors (`email`, `username`, `firstName`, `lastName`, `password`, `role`) | Pass |
| 44 | All empty strings (`""`) | Every field `""` | `201` | `{"massage": "User created successfully "}` | **Issue:** Empty user row created in DB (`id=4`) |
| 45 | Self-assigned `"role": "admin"` | `role="admin"` | `201` | `{"massage": "User created successfully "}` | **Security issue:** Anyone registering can choose `"admin"` |

### 4.7 `POST /login` — Login / Token Issue

| # | Test Case | Content-Type & Payload | Status | Response Body | Assessment |
|---|---|---|---|---|---|
| 46 | Valid login (`qa_tester_01`) | form-data, valid creds | `200` | `{"acess_token": "<jwt>", "token_type": "bearer"}` | **Bug:** key typo `"acess_token"` instead of `"access_token"` |
| 47 | Valid login (existing `johndoe`) | form-data, valid creds | `200` | `{"acess_token": "<jwt>", "token_type": "bearer"}` | **Bug:** key typo `"acess_token"` instead of `"access_token"` |
| 48 | Wrong password | form-data, `johndoe` / `WrongPassword` | **`200`** | `"Failed authentication"` | **Bug:** returns `200 OK` plain string instead of `401 Unauthorized` |
| 49 | Non-existent username | form-data, `no_such_user` | **`200`** | `"Failed authentication"` | **Bug:** returns `200 OK` plain string instead of `401 Unauthorized` |
| 50 | Empty `username` & `password` (`""`) | form-data, `username=""`, `password=""` | `422` | `missing` errors for `username` & `password` | Pass |
| 51 | Missing form fields | form-data, `{}` | `422` | `missing` errors for `username` & `password` | Pass |
| 52 | JSON body instead of form-data | `application/json` | `422` | `missing` errors for `username` & `password` | Expected (`OAuth2PasswordRequestForm` requires `application/x-www-form-urlencoded`) |

---

## 5. Auth Helper Tests (`router/auth.py` — Not Yet Wired to Routes)

| # | Check | Result | Assessment |
|---|---|---|---|
| 1 | Decoded payload from `create_assess_token("johndoe", 1, timedelta(minutes=30))` | `{"sub": "johndoe", "id": 1, "exp": <timestamp>}` | Works (note typo in function name `create_assess_token`) |
| 2 | `get_current_user(valid_token)` | Returns `{"username": "johndoe", "id": 1}` | Works in `python-jose==3.5.0` |
| 3 | `get_current_user("not.a.jwt")` | Raises `HTTPException(status_code=404, detail="User not found")` | **Bug:** should be `401 Unauthorized` with `WWW-Authenticate: Bearer` |
| 4 | `get_current_user(expired_token)` | Raises `HTTPException(status_code=404, detail="User not found")` | **Bug:** should be `401 Unauthorized` |
| 5 | `jwt.decode(tok, SECRET_KEY, ALGORITHM)` | Passed in `python-jose==3.5.0` | **Code smell:** passing string instead of `algorithms=[ALGORITHM]` (non-portable; use keyword arg) |

---

## 6. Additional Code-Level Findings (No Code Modified)

### [router/auth.py](file:///d:/Phitron/SDT/Software%20Development%20Project/Week_05/Module_06/router/auth.py)
- **Line 2:** Unused import `FastAPI`.
- **Line 10:** Unused import `JWTError` (because line 58 uses a bare `except:` instead of `except JWTError:`).
- **Line 17:** Hardcoded `SECRET_KEY` (move to environment variable).
- **Line 39:** Typo `create_assess_token` → `create_access_token`.
- **Line 50:** `jwt.decode(token, SECRET_KEY, ALGORITHM)` should be `jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])`.
- **Lines 56 & 59:** Returns `404 "User not found"` on invalid/missing/expired token instead of `401 Unauthorized`.
- **Line 58:** Bare `except:` swallows all unexpected exceptions (not just `JWTError`).
- **Lines 61–69:** Duplicates `get_db()` and `db_dependency` from `main.py`.
- **Line 88:** Response typo `"massage": "User created successfully "` (key typo + trailing space).
- **Line 94:** Parameter typo `from_data` → `form_data`.
- **Line 100:** Returns `"Failed authentication"` with HTTP `200` instead of raising `HTTPException(status_code=401, ...)`.
- **Line 102:** Key typo `"acess_token"` → `"access_token"`.
- **Missing:** No `username`/`email` uniqueness check before `db.commit()` (causes `500 IntegrityError`).
- **Missing:** No `min_length` / `max_length` validation on `CreateUsers` (especially password `<= 72` bytes for bcrypt) or `EmailStr` for `email` or enum/default for `role`.
- **Missing:** `authenticate_user` does not check `user.is_active`.

### [main.py](file:///d:/Phitron/SDT/Software%20Development%20Project/Week_05/Module_06/main.py)
- **Line 12:** `FastAPI()` has no `title`/`description`/`tags`; all endpoints appear under `default` in Swagger UI.
- **Lines 17–18, 27–28:** `title` and `description` allow empty strings `""` (no `min_length=1`).
- **Line 67:** `POST /create/` has a trailing slash while all other routes (`/createuser`, `/login`, `/todo/{todo_id}`, `/edit/{todo_id}`, `/delete/{todo_id}`) do not.
- **Line 74:** Response typo `"massage": "Todo created successfully "` (whereas lines 93 and 107 use `"message"` without trailing spaces).
- **Lines 86–89:** `update_todo.model_dump(exclude_unset=True)` preserves explicitly supplied `null`s and overwrites DB columns with `NULL`.
- **Lines 53–108:** None of the todo endpoints depend on `get_current_user` yet, so authentication/authorization is not enforced and `owner_id` is never set.
- **Line 103:** `delete_specific_todos_by_id` queries `Todos` a second time instead of calling `db.delete(todo)`.

### [models.py](file:///d:/Phitron/SDT/Software%20Development%20Project/Week_05/Module_06/models.py)
- Non-PK columns in both `Todos` and `Users` omit `nullable=False`, allowing `NULL` writes like the `PUT /edit/1` test above demonstrated.

### [database.py](file:///d:/Phitron/SDT/Software%20Development%20Project/Week_05/Module_06/database.py)
- Line 3 uses deprecated `from sqlalchemy.ext.declarative import declarative_base` (in SQLAlchemy 2.x, `from sqlalchemy.orm import declarative_base` is preferred).
- Foreign key enforcement (`PRAGMA foreign_keys = ON`) is not configured for SQLite.

---

## 7. Prioritized Fix Checklist (When You're Ready to Edit Code)

1. **Fix `POST /login`:** return `"access_token"` (not `"acess_token"`) and raise `HTTPException(status_code=401, detail="Failed authentication")` on invalid credentials.
2. **Fix `POST /createuser`:** handle duplicate `username`/`email` (return `409 Conflict` or `400`), add `min_length`/`max_length` (password max 72 bytes for bcrypt), validate email format (`EmailStr`), and avoid accepting arbitrary `role` from public signup.
3. **Fix `get_current_user`:** catch `JWTError` specifically, pass `algorithms=[ALGORITHM]`, and raise `401 Unauthorized` with `WWW-Authenticate: Bearer`.
4. **Fix `PUT /edit/{todo_id}`:** filter out `None` values (or use `exclude_none=True` / reject explicit nulls) and add `nullable=False` on required model columns.
5. **Wire auth to todo routes:** add `user_dependency` to todo endpoints, set `owner_id` on creation, and filter todos by owner.
6. **Standardize responses & routes:** change `"massage"` to `"message"`, trim trailing spaces, align trailing slashes (`/create` vs `/create/`), add router tags, and deduplicate `get_db`.
7. **Security hygiene:** move `SECRET_KEY` into an environment variable and check `user.is_active` during login.

---

## 8. Integrity Verification

- Original workspace files (`.py` and `todosapp.db`) were **not modified**.
- In the isolated scratch copies (`app_copy` for ASGI checks and `swagger_live` for live Chrome Swagger UI checks), tests mutated the copies only, confirming all write/delete/error behaviors without affecting your real database.

---

## 9. Live Chrome Swagger UI Verification (`http://127.0.0.1:8008/docs`)

Tested interactively inside **Google Chrome** using Swagger UI's **Try it out → Execute** controls.

### 9.1 Swagger UI Overview Observed
- **Page title:** `FastAPI - Swagger UI` (Heading: `FastAPI 0.1.0`, `OAS 3.1`)
- **Authorize padlock button:** **Missing** (not rendered because no security scheme is attached to any route)
- **Tags / Sections:** Only `default` and `Schemas`
- **Visible endpoints (7 total):**
  1. `POST /createuser` — Create Users
  2. `POST /login` — Login User
  3. `GET /` — Read Todos
  4. `GET /todo/{todo_id}` — Read Specific Todos By Id
  5. `POST /create/` — Create Todos
  6. `PUT /edit/{todo_id}` — Update Specific Todos By Id
  7. `DELETE /delete/{todo_id}` — Delete Specific Todos By Id

### 9.2 Live Swagger UI Execution Results

| Endpoint | Case Executed in Swagger UI | Status | UI Badge | Response Body |
|---|---|---|---|---|
| `GET /` | Initial empty state | `200` | — | `[]` |
| `POST /create/` | Valid todo (`Swagger Test Todo`, priority `3`) | `201` | `Undocumented` | `{"massage": "Todo created successfully "}` |
| `POST /create/` | Invalid `priority: 0` | `422` | — | `greater_than` (`gt: 0`) |
| `POST /create/` | Invalid `priority: 6` | `422` | — | `less_than` (`lt: 6`) |
| `POST /create/` | Invalid `description` (101 `'x'` chars) | `422` | — | `string_too_long` (`max_length: 100`) |
| `POST /create/` | Empty strings (`title: ""`, `description: ""`, priority `1`) | `201` | `Undocumented` | `{"massage": "Todo created successfully "}` |
| `GET /` | After creates | `200` | — | 4 todos returned, **all with `owner_id: null`** |
| `GET /todo/{todo_id}` | Valid id (`1`) | `200` | — | Returns todo `id: 1` (`owner_id: null`) |
| `GET /todo/{todo_id}` | Non-existent id (`99999`) | `404` | `Undocumented` | `{"detail": "Todo not found!!!"}` |
| `GET /todo/{todo_id}` | Non-integer id (`abc`) | *(Blocked)* | Client-side | Red `.invalid` border — Swagger UI blocked execution; no HTTP request sent |
| `PUT /edit/{todo_id}` | Partial update on id `1` (`{"title": "Swagger Updated"}`) | `200` | — | `{"message": "Todo updated successfully"}` |
| `PUT /edit/{todo_id}` | Explicit nulls on id `1` (`title/description/priority/completed: null`) | `200` | — | `{"message": "Todo updated successfully"}` |
| `GET /todo/1` | Re-check after explicit nulls | `200` | — | `{"priority": null, "id": 1, "owner_id": null, "completed": null, "title": null, "description": null}` (**confirmed data wipe**) |
| `PUT /edit/{todo_id}` | Invalid `priority: 0` on id `1` | `422` | — | `greater_than` (`gt: 0`) |
| `PUT /edit/{todo_id}` | Non-existent id (`99999`) | `404` | `Undocumented` | `{"detail": "Todo not found!!!"}` |
| `DELETE /delete/{todo_id}` | Delete id `1` (1st time) | `200` | — | `{"message": "Todo deleted successfully"}` |
| `DELETE /delete/{todo_id}` | Delete id `1` (2nd time) | `404` | `Undocumented` | `{"detail": "Todo not found!!!"}` |
| `DELETE /delete/{todo_id}` | Non-existent id (`99999`) | `404` | `Undocumented` | `{"detail": "Todo not found!!!"}` |
| `POST /createuser` | Valid new user (`swaggeruser`) | `201` | `Undocumented` | `{"massage": "User created successfully "}` |
| `POST /createuser` | Duplicate username (`johndoe`) | **`500`** | `Undocumented` | `Internal Server Error` |
| `POST /createuser` | Duplicate email (`john.doe@example.com`) | **`500`** | `Undocumented` | `Internal Server Error` |
| `POST /createuser` | Invalid email (`"not-an-email"`) | `201` | `Undocumented` | `{"massage": "User created successfully "}` |
| `POST /createuser` | Password > 72 bytes (100 `'a'` chars) | **`500`** | `Undocumented` | `Internal Server Error` |
| `POST /login` | Valid login (`swaggeruser` / `StrongPassword123`) | `200` | — | `{"acess_token": "<jwt>", "token_type": "bearer"}` (**typo `"acess_token"`**) |
| `POST /login` | Wrong password | **`200`** | — | `"Failed authentication"` |
| `POST /login` | Non-existent user (`nobody_here`) | **`200`** | — | `"Failed authentication"` |

### 9.3 Additional Swagger UI & Console Observations
- **All `200` response examples show `"string"`** because no `response_model` / response schema is declared on the routes.
- **Undocumented status codes in Swagger UI:** `201` (`POST /create/`, `POST /createuser`), `404` (`GET /todo/{todo_id}`, `PUT /edit/{todo_id}`, `DELETE /delete/{todo_id}`), and `500` (`POST /createuser`).
- **`POST /login` form pre-fill:** Swagger UI pre-fills `client_id=string` and `client_secret=********` (ignored by the server).
- **No Swagger UI JS runtime errors.** Expected HTTP console error entries logged during negative tests: `422` (4x), `404` (4x), `500` (3x).
- **Browser UI accessibility/DOM warnings (minor, from Swagger UI itself):** 25 form fields without `id`/`name`, 2 password inputs not wrapped in a `<form>`.

---

## 10. Re-Test Verification (After Typo Fixes Only)

Re-tested live in Chrome Swagger UI (`http://127.0.0.1:8008/docs`) on a fresh isolated copy with only the typo fixes applied (`create_access_token`, `form_data`, `"message"` without trailing spaces, and `"access_token"`).

| Endpoint | Case | Status | Response Body | Result |
|---|---|---|---|---|
| `GET /` | Initial empty state | `200` | `[]` | Pass |
| `POST /create/` | Valid todo (`Retest Todo`) | `201` (`Undocumented`) | `{"message": "Todo created successfully"}` | **Typo fixed** (no `"massage"`, no trailing space) |
| `GET /` | After create | `200` | `[{"id": 1, "priority": 3, "owner_id": null, "title": "Retest Todo", ...}]` | Pass (`owner_id` still `null`) |
| `GET /todo/1` | Existing todo | `200` | `{"id": 1, ...}` | Pass |
| `GET /todo/99999` | Non-existent todo | `404` (`Undocumented`) | `{"detail": "Todo not found!!!"}` | Pass |
| `PUT /edit/1` | Partial update (`{"title": "Retest Updated"}`) | `200` | `{"message": "Todo updated successfully"}` | Pass |
| `DELETE /delete/1` | Existing todo | `200` | `{"message": "Todo deleted successfully"}` | Pass |
| `POST /createuser` | Valid user (`retestuser`) | `201` (`Undocumented`) | `{"message": "User created successfully"}` | **Typo fixed** (no `"massage"`, no trailing space) |
| `POST /login` | Valid login (`retestuser`) | `200` | `{"access_token": "<jwt>", "token_type": "bearer"}` | **Typo fixed** (`"access_token"`, not `"acess_token"`) |
| `POST /login` | Wrong password | `200` | `"Failed authentication"` | Unchanged (logic not modified) |
| `POST /createuser` | Duplicate username (`johndoe`) | `500` (`Undocumented`) | `Internal Server Error` | Unchanged (logic not modified) |

- **Console:** No unexpected JS/Swagger UI errors; only expected HTTP logs for `GET /todo/99999` (`404`) and duplicate `johndoe` (`500`).
- **Original DB:** [todosapp.db](file:///d:/Phitron/SDT/Software%20Development%20Project/Week_05/Module_06/todosapp.db) remained untouched.

