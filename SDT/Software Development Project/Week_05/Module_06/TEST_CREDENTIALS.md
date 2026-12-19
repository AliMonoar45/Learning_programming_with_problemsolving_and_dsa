# Test Users & Todos Credentials

Seeded via **live Chrome Swagger UI** (`http://127.0.0.1:8000/docs`) into [todosapp.db](file:///d:/Phitron/SDT/Software%20Development%20Project/Week_05/Module_06/todosapp.db) with **no code changes**. Each user was authenticated via Swagger UI's **Authorize** modal before creating their 5 todos, so every todo already has its matching `owner_id`.

## Test Users (Created for Future Testing)

| User ID | Username | Password | Email | Name | Role | Todos Count |
|---|---|---|---|---|---|---|
| `2` | `alice_smith` | `AlicePass@123` | `alice.smith@example.com` | Alice Smith | `user` | `5` (IDs `1–5`) |
| `3` | `bob_jones` | `BobPass@123` | `bob.jones@example.com` | Bob Jones | `user` | `5` (IDs `6–10`) |
| `4` | `charlie_ray` | `CharliePass@123` | `charlie.ray@example.com` | Charlie Ray | `user` | `5` (IDs `11–15`) |
| `5` | `diana_lee` | `DianaPass@123` | `diana.lee@example.com` | Diana Lee | `user` | `5` (IDs `16–20`) |
| `6` | `eve_admin` | `EveAdmin@123` | `eve.admin@example.com` | Eve Carter | `admin` | `5` (IDs `21–25`) |

> **Pre-existing user (unchanged):** User ID `1` — username `johndoe`, email `john.doe@example.com`, role `user`, `0` todos (existed before seeding).

---

## Todos by User (25 Total)

### `alice_smith` (User ID `2`, `owner_id = 2`)
| Todo ID | Title | Priority | Completed |
|---|---|---|---|
| `1` | `[alice_smith] Setup FastAPI project` | `5` | `true` |
| `2` | `[alice_smith] Read SQLAlchemy docs` | `4` | `false` |
| `3` | `[alice_smith] Design database schema` | `4` | `true` |
| `4` | `[alice_smith] Write unit tests` | `3` | `false` |
| `5` | `[alice_smith] Buy groceries` | `1` | `false` |

### `bob_jones` (User ID `3`, `owner_id = 3`)
| Todo ID | Title | Priority | Completed |
|---|---|---|---|
| `6` | `[bob_jones] Fix login status code` | `5` | `false` |
| `7` | `[bob_jones] Handle duplicate signup` | `5` | `false` |
| `8` | `[bob_jones] Add email validation` | `3` | `false` |
| `9` | `[bob_jones] Update README` | `2` | `true` |
| `10` | `[bob_jones] Morning workout` | `2` | `true` |

### `charlie_ray` (User ID `4`, `owner_id = 4`)
| Todo ID | Title | Priority | Completed |
|---|---|---|---|
| `11` | `[charlie_ray] Practice JWT decoding` | `4` | `false` |
| `12` | `[charlie_ray] Refactor get_db helper` | `3` | `false` |
| `13` | `[charlie_ray] Test PUT null values` | `4` | `false` |
| `14` | `[charlie_ray] Review PR feedback` | `2` | `true` |
| `15` | `[charlie_ray] Pay electricity bill` | `5` | `false` |

### `diana_lee` (User ID `5`, `owner_id = 5`)
| Todo ID | Title | Priority | Completed |
|---|---|---|---|
| `16` | `[diana_lee] Explore Swagger Authorize` | `5` | `false` |
| `17` | `[diana_lee] Add response models` | `3` | `false` |
| `18` | `[diana_lee] Clean unused imports` | `1` | `true` |
| `19` | `[diana_lee] Book dentist appointment` | `2` | `false` |
| `20` | `[diana_lee] Organize study notes` | `3` | `true` |

### `eve_admin` (User ID `6`, `owner_id = 6`)
| Todo ID | Title | Priority | Completed |
|---|---|---|---|
| `21` | `[eve_admin] Audit user roles` | `5` | `false` |
| `22` | `[eve_admin] Move SECRET_KEY to env` | `5` | `false` |
| `23` | `[eve_admin] Check bcrypt length limit` | `4` | `false` |
| `24` | `[eve_admin] Enable SQLite foreign keys` | `3` | `false` |
| `25` | `[eve_admin] Backup database file` | `2` | `true` |

---

## Quick Usage in Swagger UI
1. Start the server: `uvicorn main:app --reload`
2. Open `http://127.0.0.1:8000/docs`
3. Click **Authorize** (top right) and sign in with any `username` and `password` above (leave `client_id` and `client_secret` blank).
4. Call `GET /` to view that user's 5 todos, or test cross-user isolation using another user's todo ID.
