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
Higher priority and closer due dates produce a higher urgency score.

Tasks that are due today or overdue are clamped to 1 day so they surface at the top without division-by-zero issues.

✨ Features & Functionality
User Authentication

Register with name, email, and password (minimum 6 characters).

Login with JWT-based authentication (bcryptjs password hashing + jsonwebtoken).

Protected dashboard routes on the frontend and protected API routes on the backend.

Task Management (CRUD)

Create tasks with title, description, due date, and priority.

View tasks belonging only to the logged-in user.

Toggle task status between Pending and Done.

Delete tasks with confirmation.

Smart View Prioritisation

Toggle Smart View to sort tasks by urgency score.

Filtering

Filter tasks by status (Pending / Done) and priority (Low / Medium / High).

Validation & Error Handling

Backend request validation using express-validator.

Centralised Express error-handling middleware with consistent JSON responses.

Ownership checks so users cannot update or delete another user's tasks.

Frontend error banners and automatic logout on 401 Unauthorized.

Responsive UI

Styled with Tailwind CSS for desktop and mobile layouts.

🛠 Technologies Used
Frontend
React.js (Vite)

React Router DOM

Axios

Tailwind CSS

React Context API (AuthContext)

Backend
Node.js

Express.js

MongoDB & Mongoose

JSON Web Token (jsonwebtoken)

bcryptjs

express-validator

cors

dotenv

nodemon (development)

Database & Tools
MongoDB Atlas (Cloud Database)

MongoDB Compass

VS Code

Code0 (CodeZero) VS Code Extension

Git & GitHub

🏗 Application Architecture
The project follows a separated client/server architecture with a layered backend (routes → middleware → controllers → models).

text
taskflow-mern/
├── client/                         # React frontend (Vite + Tailwind)
│   ├── src/
│   │   ├── context/
│   │   │   └── AuthContext.jsx     # Login/register/logout & token persistence
│   │   ├── pages/
│   │   │   ├── AuthPage.jsx        # Login / Register UI
│   │   │   └── Dashboard.jsx       # Task CRUD, filters, Smart View
│   │   ├── services/
│   │   │   └── api.js              # Axios instance + JWT interceptor
│   │   ├── utils/
│   │   │   └── urgencyScore.js     # Smart View urgency formula
│   │   ├── App.jsx                 # Routing & protected routes
│   │   ├── main.jsx
│   │   └── index.css               # Tailwind directives
│   └── package.json
│
├── server/                         # Express + MongoDB backend
│   ├── config/
│   │   └── db.js                   # MongoDB connection & env config
│   ├── controllers/
│   │   ├── authController.js       # Register & login business logic
│   │   └── taskController.js       # Task CRUD logic
│   ├── middleware/
│   │   ├── authMiddleware.js       # JWT verification middleware
│   │   └── errorMiddleware.js      # Central error handler
│   ├── models/
│   │   ├── User.js                 # User Mongoose schema
│   │   └── Task.js                 # Task Mongoose schema
│   ├── routes/
│   │   ├── authRoutes.js           # /api/auth/*
│   │   └── taskRoutes.js           # /api/tasks/*
│   ├── .env.example
│   ├── app.js                      # Express app & route mounting
│   └── server.js                   # Server entry point
│
├── README.md
└── .gitignore
API Endpoints
Method	Endpoint	Description	Auth Required
GET	/api/health	Health check	No
POST	/api/auth/register	Register a new user	No
POST	/api/auth/login	Login and receive JWT	No
GET	/api/tasks	Get user's tasks (optional ?status=&priority=)	Yes
POST	/api/tasks	Create a new task	Yes
PUT	/api/tasks/:id	Update a task (ownership checked)	Yes
DELETE	/api/tasks/:id	Delete a task (ownership checked)	Yes
⚙️ Setup & Installation
Prerequisites
Node.js (v18+)

npm

MongoDB Atlas account or local MongoDB instance

1. Clone the Repository
bash
git clone https://github.com/<your-username>/taskflow-mern.git
cd taskflow-mern
2. Backend Setup
bash
cd server
npm install
Create a server/.env file (use server/.env.example as reference):

env
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/TaskFlow?retryWrites=true&w=majority
PORT=5000
JWT_SECRET=your_jwt_secret_key
NODE_ENV=development
3. Frontend Setup
bash
cd ../client
npm install
▶️ Instructions to Run the Application
You need two terminals running simultaneously.

Terminal 1 — Backend
bash
cd server
npm run dev
Expected output:

text
Connected to MongoDB
Server running on port http://localhost:5000
Verify health endpoint: http://localhost:5000/api/health → {"status":"OK","message":"TaskFlow API is running"}

Terminal 2 — Frontend
bash
cd client
npm run dev
Open the app at:

text
http://localhost:5173
📸 Screenshots
Register Page
![Register Page](register.png)

Dashboard — Create & Manage Tasks
![Dashboard](dashboard.png)

Dashboard — Smart View Enabled (Urgency Sorting)
![Dashboard with Smart View](smart-view.png)

🧪 Testing & Validation
Manual Test Workflow Checklist
☑ Register a new user with valid details → returns 201 and navigates to dashboard.
☑ Register with invalid email / password < 6 chars → validation error displayed.
☑ Login with correct credentials → returns JWT and stores token.
☑ Login with wrong credentials → returns 401 error message.
☑ Access /api/tasks without token → returns 401 Not authorized.
☑ Create a task with valid title and due date → returns 201 and appears in list.
☑ Create a task with missing title → returns 400 validation message.
☑ Toggle Smart View ON → tasks reorder by urgency score.
☑ Filter tasks by status and priority → API query parameters return filtered results.
☑ Mark task Done/Pending → updates via PUT /api/tasks/:id.
☑ Delete task → removes via DELETE /api/tasks/:id.
☑ Verify persisted data in MongoDB Compass (TaskFlow → users and tasks).
Known Limitations
No pagination for very large task lists.

Task due dates use date-only input with local browser formatting; timezone conversion is basic.

Overdue tasks are clamped to 1 day in the urgency formula, so two overdue tasks with the same priority rank equally.

No password reset or email verification flow.

Deleting a user is not exposed in the UI; if added later, associated tasks should be cascade-deleted.

🤖 AI Development Experience — Code0 (CodeZero) VS Code Extension
I used the Code0 VS Code extension as an interactive pair programmer for debugging, explaining errors, structuring modules, and verifying API behaviour. Every AI-suggested change was reviewed, tested locally, and validated against MongoDB and the React UI before keeping it.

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