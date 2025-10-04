
# Employee Management System (Combined)

This archive contains:
- `backend/` : the Spring Boot backend (unzipped from the uploaded archive)
- `frontend/` : a React.js frontend scaffold that calls the backend endpoints at `/api/v1/employees`

Frontend setup (inside `/frontend`):
```bash
# requires Node.js 18.17.1 as requested by you
npm install
npm start
```

If the backend runs on a different host/port, edit `frontend/src/api.js` and set `BASE_URL` accordingly (for example `http://localhost:8080`).
