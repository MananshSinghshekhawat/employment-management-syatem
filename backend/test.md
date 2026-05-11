# Employee Management System — Postman API Testing Guide

> Base URL: `http://localhost:5000`

---

## 1. Root Endpoint

### `GET /`

Check if the API is running.

**Response (200):**
```json
{
  "success": true,
  "message": "Employee Management System API is running",
  "endpoints": {
    "employees": "/api/employees",
    "signup": "/api/signup",
    "login": "/api/login"
  }
}
```

---

## 2. Signup APIs

### `POST /api/signup` — Register a new user

**Body (JSON):**
```json
{
  "id": 2,
  "name": "rahul sharma",
  "email_id": "rahul@gmail.com",
  "password": 87654321,
  "phone": 9876543210
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "id": 2,
    "name": "rahul sharma",
    "email_id": "rahul@gmail.com",
    "phone": 9876543210
  }
}
```

**Error — Duplicate email (409):**
```json
{
  "success": false,
  "message": "User with email rahul@gmail.com already exists"
}
```

**Error — Missing fields (400):**
```json
{
  "success": false,
  "message": "id, name, email_id, and password are required fields"
}
```

---

### `GET /api/signup` — Get all users

**Response (200):**
```json
{
  "success": true,
  "message": "Users fetched successfully",
  "count": 2,
  "data": [
    {
      "id": 1,
      "name": "manansh",
      "email_id": "manansh@gmail.com",
      "phone": 9928430128
    },
    {
      "id": 2,
      "name": "rahul sharma",
      "email_id": "rahul@gmail.com",
      "phone": 9876543210
    }
  ]
}
```

---

### `GET /api/signup/:id` — Get user by ID

**URL:** `http://localhost:5000/api/signup/1`

**Response (200):**
```json
{
  "success": true,
  "message": "User fetched successfully",
  "data": {
    "id": 1,
    "name": "manansh",
    "email_id": "manansh@gmail.com",
    "phone": 9928430128
  }
}
```

**Error — Not found (404):**
```json
{
  "success": false,
  "message": "User with id 99 not found"
}
```

---

### `PUT /api/signup/:id` — Update user

**URL:** `http://localhost:5000/api/signup/1`

**Body (JSON):**
```json
{
  "name": "manansh updated",
  "email_id": "manansh@gmail.com",
  "password": 99999999,
  "phone": 9928430128
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "User updated successfully",
  "data": {
    "id": 1,
    "name": "manansh updated",
    "email_id": "manansh@gmail.com",
    "phone": 9928430128
  }
}
```

---

### `DELETE /api/signup/:id` — Delete user

**URL:** `http://localhost:5000/api/signup/1`

**Response (200):**
```json
{
  "success": true,
  "message": "User deleted successfully",
  "data": {
    "id": 1,
    "name": "manansh updated",
    "email_id": "manansh@gmail.com",
    "phone": 9928430128
  }
}
```

---

## 3. Login APIs

### `POST /api/login` — Login

**Body (JSON):**
```json
{
  "email_id": "manansh@gmail.com",
  "password": 12345678
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "id": 1,
    "name": "manansh",
    "email_id": "manansh@gmail.com",
    "phone": 9928430128
  }
}
```

**Error — Wrong password (401):**
```json
{
  "success": false,
  "message": "Invalid password"
}
```

**Error — User not found (404):**
```json
{
  "success": false,
  "message": "User not found. Please sign up first"
}
```

**Error — Missing fields (400):**
```json
{
  "success": false,
  "message": "email_id and password are required"
}
```

---

### `GET /api/login/history` — Get login history

**Response (200):**
```json
{
  "success": true,
  "message": "Login history fetched successfully",
  "count": 1,
  "data": [
    {
      "email_id": "manansh@gmail.com"
    }
  ]
}
```

---

### `POST /api/login/logout` — Logout

**Body (JSON):**
```json
{
  "email_id": "manansh@gmail.com"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Logout successful"
}
```

**Error — No session (404):**
```json
{
  "success": false,
  "message": "No active login session found for this email"
}
```

---

## 4. Employee APIs

### `POST /api/employees` — Create employee

**Body (JSON):**
```json
{
  "employee_id": 2,
  "employee_name": "priya patel",
  "phone": "8877665544",
  "employee_emailid": "priya@gmail.com",
  "department": "Engineering",
  "employee_salary": 25000
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Employee created successfully",
  "data": {
    "employee_id": 2,
    "employee_name": "priya patel",
    "phone": "8877665544",
    "employee_emailid": "priya@gmail.com",
    "department": "Engineering",
    "employee_salary": 25000
  }
}
```

**Error — Duplicate ID (409):**
```json
{
  "success": false,
  "message": "Employee with id 1 already exists"
}
```

**Error — Missing fields (400):**
```json
{
  "success": false,
  "message": "employee_id, phone, and employee_emailid are required fields"
}
```

**Error — Invalid phone (400):**
```json
{
  "success": false,
  "message": "Phone number must be exactly 10 digits"
}
```

---

### `GET /api/employees` — Get all employees

**Response (200):**
```json
{
  "success": true,
  "message": "Employees fetched successfully",
  "count": 2,
  "data": [
    {
      "employee_id": 1,
      "employee_name": "hanansh",
      "phone": "9925430128",
      "employee_emailid": "manans9@gmail.com",
      "department": "HR",
      "employee_salary": 10000
    },
    {
      "employee_id": 2,
      "employee_name": "priya patel",
      "phone": "8877665544",
      "employee_emailid": "priya@gmail.com",
      "department": "Engineering",
      "employee_salary": 25000
    }
  ]
}
```

---

### `GET /api/employees/:id` — Get employee by ID

**URL:** `http://localhost:5000/api/employees/1`

**Response (200):**
```json
{
  "success": true,
  "message": "Employee fetched successfully",
  "data": {
    "employee_id": 1,
    "employee_name": "hanansh",
    "phone": "9925430128",
    "employee_emailid": "manans9@gmail.com",
    "department": "HR",
    "employee_salary": 10000
  }
}
```

---

### `PUT /api/employees/:id` — Update employee

**URL:** `http://localhost:5000/api/employees/1`

**Body (JSON):**
```json
{
  "employee_name": "hanansh updated",
  "phone": "9925430128",
  "employee_emailid": "manans9@gmail.com",
  "department": "Finance",
  "employee_salary": 15000
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Employee updated successfully",
  "data": {
    "employee_id": 1,
    "employee_name": "hanansh updated",
    "phone": "9925430128",
    "employee_emailid": "manans9@gmail.com",
    "department": "Finance",
    "employee_salary": 15000
  }
}
```

---

### `DELETE /api/employees/:id` — Delete employee

**URL:** `http://localhost:5000/api/employees/1`

**Response (200):**
```json
{
  "success": true,
  "message": "Employee deleted successfully",
  "data": {
    "employee_id": 1,
    "employee_name": "hanansh updated",
    "phone": "9925430128",
    "employee_emailid": "manans9@gmail.com",
    "department": "Finance",
    "employee_salary": 15000
  }
}
```

---

## 5. 404 — Unknown Route

### `GET /api/anything-random`

**Response (404):**
```json
{
  "success": false,
  "message": "Route /api/anything-random not found"
}
```

---

## Quick Summary Table

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/` | API health check |
| `POST` | `/api/signup` | Register new user |
| `GET` | `/api/signup` | Get all users |
| `GET` | `/api/signup/:id` | Get user by ID |
| `PUT` | `/api/signup/:id` | Update user |
| `DELETE` | `/api/signup/:id` | Delete user |
| `POST` | `/api/login` | Login |
| `GET` | `/api/login/history` | Login history |
| `POST` | `/api/login/logout` | Logout |
| `POST` | `/api/employees` | Create employee |
| `GET` | `/api/employees` | Get all employees |
| `GET` | `/api/employees/:id` | Get employee by ID |
| `PUT` | `/api/employees/:id` | Update employee |
| `DELETE` | `/api/employees/:id` | Delete employee |

> [!IMPORTANT]
> In Postman, set **Headers** → `Content-Type: application/json` and use **Body → raw → JSON** for all POST/PUT requests.
