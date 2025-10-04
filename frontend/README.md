
# Employee Management Frontend (React)

Node engine required: **18.17.1**

## Setup (local)

1. Ensure Node.js 18.17.1 is installed.
2. From the `frontend/` directory run:
   ```bash
   npm install
   npm start
   ```
3. The frontend expects the backend API base path to be `/api/v1/employees`.
   Example endpoints used:
   - GET `/api/v1/employees` (list)
   - GET `/api/v1/employees/:id` (get one)
   - POST `/api/v1/employees` (create)
   - PUT `/api/v1/employees/:id` (update)
   - DELETE `/api/v1/employees/:id` (delete)

If your backend is running on a different host/port, update `src/api.js`'s `BASE_URL` accordingly.
