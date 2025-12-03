# Full Stack To-Do Application
A modern Task Management application built with **Next.js** (Frontend) and **Express.js** (Backend), using **SQLite** for storage. Styled with **Tailwind CSS** and **shadcn/ui**.

<img width="478" height="267" alt="Screenshot 2025-12-02 200934" src="https://github.com/user-attachments/assets/45a02585-7bda-4a56-b2dc-3be74e5e21bf" />

## 🚀 Tech Stack
### Frontend (`/client`)
- Next.js (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui
- Lucide React icons

### Backend (`/server`)
- Node.js & Express.js
- SQLite
- Nodemon, CORS, Body-Parser

## 🛠️ Installation & Setup (Steps 1–3)
### 1. Clone the repository

git clone https://github.com/YOUR_USERNAME/my-todo-app.git
cd my-todo-app

### 2. Setup the Backend
cd server
npm install
npm start
Backend runs on: http://localhost:3001

SQLite DB (todos.db) is created automatically.

### 3. Setup the Frontend
cd client
npm install
npm run dev

Frontend runs on: http://localhost:3000

### 🖥️ Usage

Open http://localhost:3000

Add tasks using Enter or Add button

Toggle completion using checkbox

Delete tasks using trash icon

Data persists in server/todos.db

📂 Project Structure

``` todo-app/
├── client/
│   ├── src/app/
│   ├── components/ui/
│   └── package.json
├── server/
│   ├── index.js
│   ├── todos.db
│   └── package.json
└── README.md
```

📝 License

This project is open source under the MIT License.
