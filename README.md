# ZenTask – Task Management Application

**A Full-Stack Task Management Application developed for the ZenOne Labs Full Stack Developer Internship Assessment.**

---

## Features

- **User Authentication** – Registration and Login with JWT.
- **Task Management** – Create, View, Update and Delete tasks.
- **Task Status** – To Do, In Progress, Completed.
- **Due Dates** – Manage task deadlines.
- **Security** – User-specific task access.
- **Role-Based Access** – Users manage their own tasks; Admins can manage all tasks.
- **Responsive UI** – Clean and user-friendly interface.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript |
| Styling | Tailwind css |
| Backend | ASP.NET Core Web API (.NET 10), C# |
| Database | PostgreSQL |
| Authentication | JWT |
| Tools | VS Code, Git, GitHub |

## Setup and Installation

### 1. Clone Repository

```bash
git clone https://github.com/sJegajeevan/zenone-labs-fullstack-task-Sivagnanasundaram-Jegajeevan.git
cd ZenTask
```

### 2. Backend Setup

```bash
cd backend/ZenTask.API
dotnet restore
dotnet ef database update
dotnet run
```

Configure PostgreSQL connection string and JWT key using .NET User Secrets.

### Database migrations

Apply the role migration without resetting existing data:

```bash
cd backend/ZenTask.API
dotnet ef database update
```

The migration adds a non-null `Role` column with the `User` default, preserving
existing accounts and tasks.

### Safely create the first Admin

1. Register the intended administrator through the normal public registration
   flow. Public registration always assigns the `User` role.
2. Using a trusted database-operator account and a secure database connection,
   promote that specific registered email in a transaction:

   ```sql
   BEGIN;
   UPDATE "Users"
   SET "Role" = 'Admin'
   WHERE "Email" = lower(trim('admin@example.com'));
   SELECT "Id", "Email", "Role"
   FROM "Users"
   WHERE "Email" = lower(trim('admin@example.com'));
   COMMIT;
   ```

   Replace the example email with the exact account being promoted. Verify that
   exactly one row was updated and the query returns `Admin`. Do not expose this
   database operation through a public API or frontend.
3. Sign out and sign back in to receive a token with the new role claim. Role
   changes affect newly issued tokens; existing tokens remain valid until they
   expire.

### RBAC verification

1. Register two ordinary accounts, User A and User B, and sign in to each in
   separate browser sessions. Both should see Dashboard and My Tasks, but not
   the Admin section.
2. Create a task as User A. Verify User A can view, update, and delete it.
   Verify User B receives `404 Not Found` when requesting or modifying that
   task by ID, and the task does not appear in User B's list.
3. Promote one account using the controlled database procedure above and sign
   in again. Its navigation should now include **Admin · All Tasks**. It should
   see tasks from both users, including their owner user IDs, and be able to
   update or delete either user's task.
4. Call the task API directly with a User token to confirm that UI restrictions
   are not the only authorization boundary. The backend scopes User queries to
   their own account and rejects unsupported roles.

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend: `http://localhost:5173`

## Project Structure

```text
ZenTask/
│
├── backend/
│   └── ZenTask.API/
│       ├── Controllers/
│       │   ├── AuthController.cs
│       │   └── TasksController.cs
│       │
│       ├── Data/
│       │   └── ApplicationDbContext.cs
│       │
│       ├── DTOs/
│       │   ├── LoginRequest.cs
│       │   ├── RegisterRequest.cs
│       │   ├── CreateTaskRequest.cs
│       │   ├── UpdateTaskRequest.cs
│       │   └── TaskResponse.cs
│       │
│       ├── Model/
│       │   ├── user.cs
│       │   └── TaskItem.cs
│       │
│       ├── Services/
│       │   ├── ITaskService.cs
│       │   └── TaskService.cs
│       │
│       ├── Migrations/
│       ├── Program.cs
│       ├── appsettings.json
│       └── ZenTask.API.csproj
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   │   ├── LoginPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   └── DashboardPage.jsx
│   │   ├── apiClient.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## API Documentation

**Base URL:** `http://localhost:5188`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register user |
| POST | `/auth/login` | User login |
| GET | `/admin/dashboard-summary` | Admin-only aggregate dashboard summary and recent task owners |
| GET | `/admin/users` | Admin-only paginated normal-user list with task totals |
| GET | `/tasks` | Get all tasks |
| GET | `/tasks/{id}` | Get task by ID |
| POST | `/tasks` | Create task |
| PUT | `/tasks/{id}` | Update task |
| DELETE | `/tasks/{id}` | Delete task |

Task APIs require JWT Bearer Token authentication. The Admin dashboard summary
requires an Admin JWT role; it returns aggregate counts and recent task titles
with owner names and IDs, but does not return credentials or account directory
data.



## Live Application


Frontend: https://zenone-labs-fullstack-task-sivagnan.vercel.app

Backend: https://zentask-backend.mangodune-ded40145.southeastasia.azurecontainerapps.io

GitHub: https://github.com/sJegajeevan/zenone-labs-fullstack-task-Sivagnanasundaram-Jegajeevan




## Testing

Backend unit tests: xUnit

Backend test command: dotnet test

Frontend unit tests: Vitest + React Testing Library

Frontend test command: npm test

Frontend build command: npm run build

Current results: Backend 13 passed; Frontend 7 passed.

Test Project Structure

backend/ZenTask.API.Tests/

frontend/src/test/

## Author

**Sivagnanasundaram Jegajeevan**
