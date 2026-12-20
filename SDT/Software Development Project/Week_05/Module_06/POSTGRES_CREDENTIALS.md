# PostgreSQL Test Users & Todos Credentials

Seeded via **live Chrome Swagger UI** (`http://127.0.0.1:8009/docs`) into PostgreSQL database **`TodoApplicationDatabase`** with **no code changes**. Each user was authorized in Swagger UI's **Authorize** modal before creating their 5 todos, so every todo already has its matching `owner_id`.

All todo titles are **normal titles** with no usernames or prefixes added.

## Test Users (5 Newly Created)

| User ID | Username | Password | Email | Name | Role | Todos Count |
|---|---|---|---|---|---|---|
| `3` | `ali` | `ali` | `ali@example.com` | Ali Admin | **`admin`** | `5` (IDs `2–6`) |
| `4` | `sara_khan` | `SaraPass@123` | `sara.khan@example.com` | Sara Khan | `user` | `5` (IDs `7–11`) |
| `5` | `omar_faruk` | `OmarPass@123` | `omar.faruk@example.com` | Omar Faruk | `user` | `5` (IDs `12–16`) |
| `6` | `nadia_islam` | `NadiaPass@123` | `nadia.islam@example.com` | Nadia Islam | `user` | `5` (IDs `17–21`) |
| `7` | `rafi_ahmed` | `RafiPass@123` | `rafi.ahmed@example.com` | Rafi Ahmed | `user` | `5` (IDs `22–26`) |

> **Note on User ID `2`:** Skipped automatically by PostgreSQL's sequence after an initial duplicate `johndoe` request rolled back during Swagger UI form seeding.  
> **Pre-existing user (unchanged):** User ID `1` — username `johndoe`, email `john.doe@example.com`, role `user`, `1` todo (`id=1`, `Learn FastAPI`, priority `3`, `completed=false`).

---

## Todos by User (25 Newly Created, 26 Total in DB)

### `ali` — Admin (User ID `3`, `owner_id = 3`)
| Todo ID | Title | Priority | Completed |
|---|---|---|---|
| `2` | `Review server logs` | `5` | `false` |
| `3` | `Update database backup` | `5` | `true` |
| `4` | `Audit user permissions` | `4` | `false` |
| `5` | `Plan sprint roadmap` | `3` | `false` |
| `6` | `Reply to team emails` | `2` | `true` |

### `sara_khan` (User ID `4`, `owner_id = 4`)
| Todo ID | Title | Priority | Completed |
|---|---|---|---|
| `7` | `Buy groceries` | `3` | `false` |
| `8` | `Finish Python assignment` | `5` | `false` |
| `9` | `Schedule dentist visit` | `2` | `true` |
| `10` | `Read two book chapters` | `2` | `false` |
| `11` | `Water indoor plants` | `1` | `true` |

### `omar_faruk` (User ID `5`, `owner_id = 5`)
| Todo ID | Title | Priority | Completed |
|---|---|---|---|
| `12` | `Pay electricity bill` | `5` | `false` |
| `13` | `Morning jog` | `3` | `true` |
| `14` | `Fix bike brake` | `4` | `false` |
| `15` | `Organize desk cables` | `1` | `true` |
| `16` | `Prepare presentation slides` | `4` | `false` |

### `nadia_islam` (User ID `6`, `owner_id = 6`)
| Todo ID | Title | Priority | Completed |
|---|---|---|---|
| `17` | `Renew library books` | `2` | `true` |
| `18` | `Practice SQL joins` | `4` | `false` |
| `19` | `Cook dinner` | `3` | `false` |
| `20` | `Clean laptop keyboard` | `1` | `true` |
| `21` | `Call parents` | `4` | `false` |

### `rafi_ahmed` (User ID `7`, `owner_id = 7`)
| Todo ID | Title | Priority | Completed |
|---|---|---|---|
| `22` | `Submit expense report` | `5` | `false` |
| `23` | `Study Docker basics` | `4` | `false` |
| `24` | `Wash the car` | `2` | `true` |
| `25` | `Order new headphones` | `1` | `false` |
| `26` | `Backup phone photos` | `3` | `true` |

---

## Quick Usage in Swagger UI
1. Open `http://127.0.0.1:8000/docs` (with your FastAPI server running).
2. Click **Authorize** (top right) and sign in with any `username` and `password` above (leave `client_id` and `client_secret` blank).
3. As a regular user (`sara_khan`, `omar_faruk`, `nadia_islam`, `rafi_ahmed`), call `GET /` to see only that user's 5 todos.
4. As admin **`ali` / `ali`**, call `GET /admin/todo` to view all 26 todos, or `DELETE /admin/delete/{todo_id}` to delete any todo.
