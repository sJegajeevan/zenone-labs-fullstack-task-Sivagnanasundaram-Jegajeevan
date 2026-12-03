# ZenTask – Task Management Application

**A Full-Stack Task Management Application developed for the ZenOne Labs Full Stack Developer Internship Assessment.**

---

## Features

- **User Authentication** – Registration and Login with JWT.
- **Task Management** – Create, View, Update and Delete tasks.
- **Task Status** – To Do, In Progress, Completed.
- **Due Dates** – Manage task deadlines.
- **Security** – User-specific task access.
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
| GET | `/tasks` | Get all tasks |
| GET | `/tasks/{id}` | Get task by ID |
| POST | `/tasks` | Create task |
| PUT | `/tasks/{id}` | Update task |
| DELETE | `/tasks/{id}` | Delete task |

Task APIs require JWT Bearer Token authentication.



## Live Application

- **Frontend:** To be updated after deployment.
- **Backend:** To be updated after deployment.
- **GitHub:** [View Repository](https://github.com/sJegajeevan/zenone-labs-fullstack-task-Sivagnanasundaram-Jegajeevan)

## Author

**Sivagnanasundaram Jegajeevan**
