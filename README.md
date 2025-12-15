# Project Entreprenual

This is a small full-stack demo implementing a shopping UI (frontend) and a minimal Express backend with file-based JSON storage.

Quick start

1. Install dependencies

   ```powershell
   npm install
   ```

2. Run the server

   ```powershell
   npm run start
   ```

3. Open in browser

   Visit `http://localhost:3000`.

Notes

- The backend stores data in `db.json`. This is a demo for development and not production-ready.
- To reset data, delete `db.json` and restart the server.
- For a production-ready app, use a proper DB (Postgres, MongoDB) and secure password storage.
 - The backend stores data in `db.json`. This is a demo for development and not production-ready.
 - To reset data, delete `db.json` and restart the server.
 - For a production-ready app, use a proper DB (Postgres, MongoDB) and secure password storage.
 - This update adds password hashing (`bcryptjs`), input validation (`express-validator`), HTTP hardening (`helmet`), and rate limiting for auth endpoints. Install new dependencies before running.

Install new dependencies (if you changed `package.json`):

```powershell
npm install
```
