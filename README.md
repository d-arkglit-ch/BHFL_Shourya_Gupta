# DeskFlow - Support Ticket Triage Board

DeskFlow is a production-grade MERN stack Support Ticket Triage Board. It enables customer support agents to visualize tickets in a Kanban-style layout grouped by stages, manage ticket progressions with strict workflow restrictions, and track SLA commitments based on ticket priority.

## Tech Stack

* **Frontend**: React, Vite, Tailwind CSS, Axios, Lucide Icons, React Hot Toast
* **Backend**: Node.js, Express.js, Mongoose, ES Modules
* **Database**: MongoDB

---

## Key Features

### 1. Board View Columns
* **Open** -> **In Progress** -> **Resolved** -> **Closed**
* Enforces transition constraints (skipping forward is forbidden, backward transitions are only allowed 1 step).
* Implements beautiful HTML5 drag-and-drop mechanics that follow the transition validations.

### 2. SLA Commitment Targets
* **Urgent**: 1 Hour
* **High**: 4 Hours
* **Medium**: 24 Hours
* **Low**: 72 Hours

### 3. Dynamic Derived Fields
* `ageMinutes`: Time between ticket creation and now (or resolution time if resolved). Stays static upon resolution.
* `slaBreached`: Computed dynamically on read. Checks if unresolved/resolved duration exceeded priority threshold.

---

## Directory Structures

### Backend Directory Layout
```
backend/
├── src/
│   ├── config/          # Database setups
│   ├── controllers/     # Controller methods (tickets, stats)
│   ├── middleware/      # Error middlewares
│   ├── models/          # Mongoose model blueprints
│   ├── routes/          # Express route boundaries
│   ├── utils/           # SLA calculations
│   └── validators/      # Payload & transition schemas
├── .env
├── .env.example
├── package.json
└── src/server.js
```

### Frontend Directory Layout
```
frontend/
├── src/
│   ├── api/             # Axios instance
│   ├── components/      # Stats, Cards, Boards, and Modals
│   ├── context/         # React Context API global state
│   ├── App.jsx          # Global router/main dashboard
│   ├── index.css        # Tailwind core directives
│   └── main.jsx         # React application root
├── .env
├── .env.example
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## Setup & Installations

### Prerequisites
* Node.js (v18+)
* MongoDB (Local or Atlas Uri)

### 1. Configure the Backend
1. Open the backend directory:
   ```bash
   cd backend
   ```
2. Install npm dependencies:
   ```bash
   npm install
   ```
3. Establish your environment parameters. Create a `.env` file from the sample:
   ```bash
   cp .env.example .env
   ```
4. Update the `MONGO_URI` to point to your database in `.env`:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/deskflow
   CORS_ORIGIN=http://localhost:5173
   ```
5. Run the server in development mode:
   ```bash
   npm run dev
   ```

### 2. Configure the Frontend
1. Open the frontend directory:
   ```bash
   cd ../frontend
   ```
2. Install npm dependencies:
   ```bash
   npm install
   ```
3. Establish your environment parameters. Create a `.env` file from the sample:
   ```bash
   cp .env.example .env
   ```
4. Define your backend target URL in `.env`:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```
5. Launch the frontend:
   ```bash
   npm run dev
   ```

---

## API Documentation & Contract Schema

### 1. Sample MongoDB Ticket Schema
```json
{
  "_id": "66504a7a8d56b02a24681122",
  "subject": "Cannot log in to portal",
  "description": "Getting a 500 error when clicking the sign-in button.",
  "customerEmail": "user@example.com",
  "priority": "high",
  "status": "open",
  "createdAt": "2026-05-26T09:00:00.000Z",
  "resolvedAt": null
}
```

### 2. API Endpoint List

#### Create Ticket
* **Method**: `POST`
* **Path**: `/api/tickets`
* **Request Payload**:
  ```json
  {
    "subject": "Cannot log in to portal",
    "description": "Getting a 500 error when clicking the sign-in button.",
    "customerEmail": "user@example.com",
    "priority": "high"
  }
  ```
* **Success Response (201 Created)**:
  ```json
  {
    "success": true,
    "data": {
      "_id": "66504a7a8d56b02a24681122",
      "subject": "Cannot log in to portal",
      "description": "Getting a 500 error when clicking the sign-in button.",
      "customerEmail": "user@example.com",
      "priority": "high",
      "status": "open",
      "createdAt": "2026-05-26T09:00:00.000Z",
      "resolvedAt": null,
      "ageMinutes": 32,
      "slaBreached": false
    }
  }
  ```

#### Fetch Tickets
* **Method**: `GET`
* **Path**: `/api/tickets`
* **Supported Query Filters**: `?status=in_progress&priority=high&breached=true` (all optional and combinable)
* **Success Response (200 OK)**:
  ```json
  {
    "success": true,
    "count": 1,
    "data": [
      {
        "_id": "66504a7a8d56b02a24681122",
        "subject": "Cannot log in to portal",
        "description": "Getting a 500 error when clicking the sign-in button.",
        "customerEmail": "user@example.com",
        "priority": "high",
        "status": "open",
        "createdAt": "2026-05-26T09:00:00.000Z",
        "resolvedAt": null,
        "ageMinutes": 32,
        "slaBreached": false
      }
    ]
  }
  ```

#### Patch Status (State Transition)
* **Method**: `PATCH`
* **Path**: `/api/tickets/:id`
* **Request Payload**:
  ```json
  {
    "status": "in_progress"
  }
  ```
* **Success Response (200 OK)**:
  ```json
  {
    "success": true,
    "data": {
      "_id": "66504a7a8d56b02a24681122",
      "subject": "Cannot log in to portal",
      "description": "Getting a 500 error when clicking the sign-in button.",
      "customerEmail": "user@example.com",
      "priority": "high",
      "status": "in_progress",
      "createdAt": "2026-05-26T09:00:00.000Z",
      "resolvedAt": null,
      "ageMinutes": 32,
      "slaBreached": false
    }
  }
  ```

#### Delete Ticket
* **Method**: `DELETE`
* **Path**: `/api/tickets/:id`
* **Success Response (200 OK)**:
  ```json
  {
    "success": true,
    "message": "Ticket deleted successfully"
  }
  ```

#### Fetch Stats
* **Method**: `GET`
* **Path**: `/api/tickets/stats`
* **Success Response (200 OK)**:
  ```json
  {
    "success": true,
    "stats": {
      "statusCounts": {
        "open": 2,
        "in_progress": 1,
        "resolved": 1,
        "closed": 0
      },
      "priorityCounts": {
        "low": 1,
        "medium": 2,
        "high": 1,
        "urgent": 0
      },
      "totalTickets": 4,
      "totalBreached": 1,
      "breachedOpenCount": 1
    }
  }
  ```

---

## Deployment Ready Checklists

### 1. Frontend (Vercel / Netlify / Render Static Site)
* Add your environment variable parameters (`VITE_API_URL`) in the service host config page.
* Point the environment variables to your production domain (e.g. `https://your-api.onrender.com/api`).
* Configure redirect rewrites (e.g., `_redirects` file for routing fallback to `index.html` on single page apps).

### 2. Backend (Render / Railway / Fly.io)
* Store `MONGO_URI` securely in the environment parameter console.
* Configure `CORS_ORIGIN` to match your deployed frontend url (e.g. `https://your-deskflow.vercel.app`).
* Keep dynamic server ports linked via `process.env.PORT`.
