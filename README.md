# Student Records Manager

A small CRUD web app to **Create, Read, Update and Delete** student records (name, course, year level).
Built by a team of five using Git, GitHub and VS Code.

- **Frontend:** HTML, CSS, JavaScript (`fetch()`, no page reloads)
- **Backend:** PHP 8 with PDO (prepared statements only), returns JSON
- **Database:** MySQL/MariaDB, structure in `database/database.sql`
- **Runs on:** Docker (Apache, PHP 8, MySQL/MariaDB, phpMyAdmin)

## Team Members and Roles

| Member | Role | Feature | Branch |
|--------|------|---------|--------|
| Member 1: _(your name)_ | Team Leader / Repo Maintainer | Setup, database, docs | `feature/setup-docs` |
| Member 2: _(name)_ | Full-stack developer | Create: add a student | `feature/create` |
| Member 3: _(name)_ | Full-stack developer | Read: list + search | `feature/read` |
| Member 4: _(name)_ | Full-stack developer | Update: edit a student | `feature/update` |
| Member 5: _(name)_ | Full-stack developer / UI | Delete + styling | `feature/delete` |

## Folder Structure

```
student-records-crud/
├── index.html
├── README.md
├── database/   (database.sql, seed.sql)
├── config/     (db.php)
├── api/        (create.php, read.php, update.php, delete.php)
├── js/         (api.js, create.js, read.js, update.js, delete.js)
└── css/        (style.css)
```

## Setup

### 1. Prerequisites
Git, Visual Studio Code, Docker, and a GitHub account.

### 2. Clone the repository
Clone inside your Docker web folder:

```bash
cd C:\docker-php83\src
git clone https://github.com/<your-team>/student-records-crud.git
```

### 3. Start Docker
Start your `docker-php83` containers (Apache + PHP 8 + MySQL/MariaDB + phpMyAdmin).

### 4. Import the database
1. Open phpMyAdmin.
2. Click **Import** and choose `database/database.sql`, then click **Import/Go**.
3. (Optional) Import `database/seed.sql` for 5 sample students.

Default Docker login: user `root`, password `rootpassword`. If your MySQL password is different,
edit `config/db.php` on **your laptop only** and **do not commit** that change.

### 5. Run the app
Open <http://localhost:8083/student-records-crud/>

You should see the title, the form and the table.

## Team Workflow

1. `git checkout main` then `git pull origin main`
2. `git checkout -b feature/your-feature`
3. Commit small and often (`feat:`, `fix:`, `docs:`, `style:`, `chore:`)
4. `git push -u origin feature/your-feature`
5. Open a pull request, get one approval, the leader merges

**Nobody pushes directly to `main`.**

## API Contract

| Endpoint | Method | Request | Success |
|----------|--------|---------|---------|
| `api/create.php` | POST | `{name, course, year_level}` | `201 {success, id}` |
| `api/read.php` | GET | optional `?search=text` | `200 {success, data}` |
| `api/update.php` | PUT | `{id, name, course, year_level}` | `200 {success}` |
| `api/delete.php` | DELETE | `{id}` | `200 {success}` |

Team motto: TBD
