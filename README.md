
- HTML, CSS, and JavaScript for the frontend
- PHP for the backend
- MySQL for the database
- Docker to run everything on our laptops


| Member | Role | What they work on | Branch |
|--------|------|-------------------|--------|
| Member 1: (Magbanua) | Team Leader | Setup, database, and README | feature/setup-docs |
| Member 2: (April) | Developer | Create (add a student) | feature/create |
| Member 3: (Patrick) | Developer | Read (list and search) | feature/read |
| Member 4: (Lazado) | Developer | Update (edit a student) | feature/update |
| Member 5: (Lumpay) | Developer | Delete and CSS styling | feature/delete |

1. Install Git, VS Code, and Docker first.
2. Clone the repo inside your docker folder:
   ```
   cd C:\docker-php83\src
   git clone https://github.com/jimuelmagbanua0-rgb/3ITB.git student-records-crud
   ```
3. Start Docker.
4. Open phpMyAdmin, click Import, choose `database/database.sql`, then click Go.
5. If you want sample data, import `database/seed.sql` too.
6. Open this in your browser:
   ```
   http://localhost:8083/student-records-crud/
   ```

The docker login is user `root` and password `rootpassword`. If your MySQL password is different, change it in `config/db.php` on your own laptop only. Please don't commit that change.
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

## Our team rules

- Nobody pushes directly to `main`.
- Every change needs a pull request and one approval.
- Always pull the latest `main` before you start working.
- Commit small and often, with clear messages like `feat: add create.php`.

## How we work

1. Pull the latest `main`
2. Make your own branch
3. Code, commit, and push
4. Open a pull request
5. A teammate reviews it, then the leader merges it

Team motto: TBD
- **Patrick Malana (Member 3 - Read):** Keep it simple and clean.