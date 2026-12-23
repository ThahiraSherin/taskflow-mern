# TaskFlow — Smart Task Manager (MERN Stack)

A full-stack personal task management application built with the **MERN stack** (MongoDB, Express.js, React.js, Node.js) that helps users prioritise daily work using an automatic **Smart View** urgency scoring algorithm.

**Author:** Thahira Sherin  
**Assessment:** Software Developer Intern — Frigga Cloud Labs

---

## 📌 Project Name & Description

**TaskFlow** solves a common productivity problem: a plain to-do list shows *what* needs to be done, but not *what should be done next*.

TaskFlow lets users:
- Create an account and securely log in with JWT authentication.
- Manage tasks with title, description, due date, priority (`Low`, `Medium`, `High`), and status (`Pending`, `Done`).
- Filter tasks by status and priority.
- Toggle **Smart View**, which automatically ranks tasks by urgency instead of creation date.

### Urgency Score Formula (Smart View)

```js
priorityWeight = { High: 3, Medium: 2, Low: 1 };
daysUntilDue   = Math.max(1, (dueDate - now) / (1000 * 60 * 60 * 24));
urgencyScore   = priorityWeight[priority] / daysUntilDue;
```

- Higher priority and closer due dates produce a higher urgency score.
- Tasks due today or overdue are clamped to `1` day so they surface at the top without division-by-zero issues.

---

## ✨ Features & Functionality

- **User Authentication**
  - Register with name, email, and password (minimum 6 characters).
  - Login with JWT authentication (`bcryptjs` hashing + `jsonwebtoken`).
  - Protected frontend routes and protected backend APIs.
- **Task Management (CRUD)**
  - Create tasks with title, description, due date, and priority.
  - View only the logged-in user's tasks.
  - Toggle status between `Pending` and `Done`.
  - Delete tasks with confirmation.
- **Smart View Prioritisation**
  - Sort tasks by urgency score instead of creation date.
- **Filtering**
  - Filter by `status` (`Pending` / `Done`) and `priority` (`Low` / `Medium` / `High`).
- **Validation & Error Handling**
  - Backend validation using `express-validator`.
  - Central error middleware with consistent JSON responses.
  - Ownership checks so users cannot modify another user's tasks.
  - Frontend error banners and logout on `401`.
- **Responsive UI**
  - Styled with Tailwind CSS.

---

## 🛠 Technologies Used

### Frontend
- React.js (Vite)
- React Router DOM
- Axios
- Tailwind CSS
- React Context API (`AuthContext`)

### Backend
- Node.js
- Express.js
- MongoDB & Mongoose
- JSON Web Token (`jsonwebtoken`)
- `bcryptjs`
- `express-validator`
- `cors`
- `dotenv`
- `nodemon`

### Database & Tools
- MongoDB Atlas
- MongoDB Compass
- VS Code
- **Code0 (CodeZero) VS Code Extension**
- Git & GitHub

---

## 🏗 Application Architecture

Separated client/server architecture with layered backend (`routes → middleware → controllers → models`).

```text
taskflow-mern/
├── client/
│   ├── src/
│   │   ├── context/AuthContext.jsx
│   │   ├── pages/AuthPage.jsx
│   │   ├── pages/Dashboard.jsx
│   │   ├── services/api.js
│   │   ├── utils/urgencyScore.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   └── package.json
├── server/
│   ├── config/db.js
│   ├── controllers/authController.js
│   ├── controllers/taskController.js
│   ├── middleware/authMiddleware.js
│   ├── middleware/errorMiddleware.js
│   ├── models/User.js
│   ├── models/Task.js
│   ├── routes/authRoutes.js
│   ├── routes/taskRoutes.js
│   ├── .env.example
│   ├── app.js
│   └── server.js
├── README.md
└── .gitignore
```

### API Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `GET` | `/api/health` | Health check | No |
| `POST` | `/api/auth/register` | Register a new user | No |
| `POST` | `/api/auth/login` | Login and receive JWT | No |
| `GET` | `/api/tasks` | Get user's tasks (optional `?status=&priority=`) | Yes |
| `POST` | `/api/tasks` | Create a new task | Yes |
| `PUT` | `/api/tasks/:id` | Update a task | Yes |
| `DELETE` | `/api/tasks/:id` | Delete a task | Yes |

---

## ⚙️ Setup & Installation

### Prerequisites
- Node.js (v18+)
- npm
- MongoDB Atlas account or local MongoDB

### 1. Clone the Repository

```bash
git clone https://github.com/ThahiraSherin/taskflow-mern.git
cd taskflow-mern
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create `server/.env` (use `server/.env.example` as reference):

```env
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/TaskFlow?retryWrites=true&w=majority
PORT=5000
JWT_SECRET=your_jwt_secret_key
NODE_ENV=development
```

### 3. Frontend Setup

```bash
cd ../client
npm install
```

---

## ▶️ Instructions to Run the Application

### Terminal 1 — Backend

```bash
cd server
npm run dev
```

Expected output:

```text
Connected to MongoDB
Server running on port http://localhost:5000
```

Health check: `http://localhost:5000/api/health` → `{"status":"OK","message":"TaskFlow API is running"}`

### Terminal 2 — Frontend

```bash
cd client
npm run dev
```

Open `http://localhost:5173`.

---

## 📸 Screenshots

### Register Page
![Register Page](register.png)

### Dashboard — Create & Manage Tasks
![Dashboard](dashboard.png)

### Dashboard — Smart View Enabled
![Dashboard with Smart View](smart-view.png)

---

## 🧪 Testing & Validation

### Manual Test Checklist
- [x] Register with valid details → `201` and redirect to dashboard.
- [x] Register with invalid email / short password → validation error shown.
- [x] Login with correct credentials → JWT stored.
- [x] Login with wrong credentials → `401` error.
- [x] Access `/api/tasks` without token → `401`.
- [x] Create valid task → `201` and appears in list.
- [x] Create task without title → `400` validation message.
- [x] Toggle Smart View ON → tasks reorder by urgency score.
- [x] Filter by status and priority → filtered results returned.
- [x] Mark Done/Pending → updates via `PUT /api/tasks/:id`.
- [x] Delete task → removes via `DELETE /api/tasks/:id`.
- [x] Verify records in MongoDB Compass (`TaskFlow` → `users`, `tasks`).

### Known Limitations
- No pagination for large task lists.
- Date input uses local browser formatting; timezone handling is basic.
- Overdue tasks clamp to 1 day in urgency formula.
- No password reset/email verification flow.

---

## 🤖 AI Development Experience — Code0 (CodeZero)

I used the **Code0 VS Code extension** as an interactive pair programmer for debugging, explaining errors, structuring modules, and verifying API behaviour. Every suggestion was reviewed, tested locally, and validated.

Specific Development Activities Using Code0
#	Development Activity	How Code0 Helped	What I Independently Verified	Final Outcome
1	Diagnosing Nodemon startup crash (MODULE_NOT_FOUND & .env mismatch)	Asked Code0 why server.js crashed on startup. It identified that app.js was requiring a missing route module (orderRoutes.js) and that db.js was not aligned with the MONGO_URI variable from .env.	Inspected server/app.js, server/server.js, and config/db.js; confirmed the exact require stack and corrected config/db.js to read process.env.MONGO_URI / process.env.PORT.	Server started cleanly and connected to MongoDB Atlas (Connected to MongoDB, port 5000).
2	Structuring Express routes, controllers, and Mongoose models	Used Code0 to outline the separation of routes/, controllers/, models/, and middleware/ for User and Task.	Manually checked every import path, ensured Task.userId references User, and tested each endpoint through the frontend + browser Network tab.	Clean layered backend with working /api/auth and /api/tasks endpoints.
3	JWT authentication & task ownership security	Used Code0 Chat to trace how protect middleware verifies Bearer tokens and how req.user is attached.	Verified jwt.verify uses JWT_SECRET, checked User.findById(decoded.id).select('-password'), and confirmed that updateTask/deleteTask return 403 if task.userId does not match req.user._id.	Secure per-user task isolation and 401 handling on missing/invalid tokens.
4	Smart View urgency utility refactoring	Asked Code0 to review the sorting logic and edge cases for tasks due today or already overdue.	Tested the formula priorityWeight / Math.max(1, daysUntilDue) with High/Medium/Low tasks due on different dates and confirmed the reorder in the dashboard.	Reusable urgencyScore.js utility driving the Smart View toggle.
5	Debugging frontend–backend integration & Devframe preview	Used Code0 to identify the Vite Devframe overlay/OTP prompt and to confirm CORS / Axios base URL configuration (http://localhost:5000/api).	Checked browser DevTools Network tab (register → 201, tasks → 200/201), verified cors() middleware, and cleared/retested localStorage auth state.	Full end-to-end flow working from register → login → create/filter/sort tasks.
How Code0 Was Used Responsibly
Code0 was used for explanation, diagnosis, and draft suggestions, not blind copy-pasting.

All generated code was validated by running the server, checking terminal logs, inspecting the browser Network tab, and verifying records in MongoDB Compass.

I can explain every module, schema, middleware function, and Smart View calculation in detail.

📄 License
This project was built for the Frigga Cloud Software Developer Intern technical assessment.

text

---

### 🖼 Important: Upload the 3 screenshot files to your GitHub repo
The README references:
- `image.png`
- `image-1.png`
- `image-2.png`

You must place those three actual PNG files in the **root of your `taskflow-mern` folder** (next to `README.md`) before pushing, otherwise GitHub will show broken image icons.

Also ensure root `.gitignore` contains:
```gitignore
node_modules/
.env
dist/
.DS_Store