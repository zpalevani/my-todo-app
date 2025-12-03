const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Initialize SQLite Database
const db = new sqlite3.Database("./todos.db", (err) => {
  if (err) {
    console.error("Error opening database:", err.message);
  } else {
    console.log("Connected to the SQLite database.");
    // Create table if it doesn't exist
    db.run(
      `CREATE TABLE IF NOT EXISTS todos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        text TEXT,
        completed INTEGER DEFAULT 0
      )`,
      (err) => {
        if (err) console.error("Error creating table:", err.message);
      }
    );
  }
});

// Routes

// 1. Get all todos
app.get("/todos", (req, res) => {
  const sql = "SELECT * FROM todos";
  db.all(sql, [], (err, rows) => {
    if (err) return res.status(400).json({ error: err.message });
    // Convert integer 0/1 to boolean for frontend convenience
    const formattedRows = rows.map(row => ({
        ...row,
        completed: !!row.completed
    }));
    res.json({ data: formattedRows });
  });
});

// 2. Add a todo
app.post("/todos", (req, res) => {
  const { text } = req.body;
  const sql = "INSERT INTO todos (text, completed) VALUES (?, ?)";
  const params = [text, 0];
  
  db.run(sql, params, function (err) {
    if (err) return res.status(400).json({ error: err.message });
    res.json({
      message: "success",
      data: { id: this.lastID, text, completed: false },
    });
  });
});

// 3. Update todo status
app.put("/todos/:id", (req, res) => {
  const { completed } = req.body; // Expect boolean
  const sql = "UPDATE todos SET completed = ? WHERE id = ?";
  const params = [completed ? 1 : 0, req.params.id];

  db.run(sql, params, function (err) {
    if (err) return res.status(400).json({ error: err.message });
    res.json({ message: "updated", changes: this.changes });
  });
});

// 4. Delete a todo
app.delete("/todos/:id", (req, res) => {
  const sql = "DELETE FROM todos WHERE id = ?";
  db.run(sql, req.params.id, function (err) {
    if (err) return res.status(400).json({ error: err.message });
    res.json({ message: "deleted", changes: this.changes });
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});