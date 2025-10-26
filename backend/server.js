
const express = require("express");
const fs = require("fs");
const path = require("path");
const { v4: uuidv4 } = require("uuid");


let globalFetch = global.fetch;
if (!globalFetch) {
  try {
    
    const nf = require("node-fetch");
    globalFetch = nf.default || nf;
    global.fetch = globalFetch;
  } catch (e) {
    
    globalFetch = null;
  }
}

const DATA_FILE = path.join(__dirname, "todos.json");
const app = express();
app.use(express.json());


app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type,Authorization");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});


function readTodos() {
  try {
    const raw = fs.readFileSync(DATA_FILE, "utf8");
    const data = JSON.parse(raw || "[]");
    return Array.isArray(data) ? data : [];
  } catch (e) {
    return [];
  }
}
function writeTodos(list) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(list, null, 2), "utf8");
}


app.get("/todos", (req, res) => {
  const todos = readTodos();
  res.json({ success: true, data: todos });
});


app.get("/todos/:id", (req, res) => {
  const id = req.params.id;
  const todos = readTodos();
  const todo = todos.find((t) => t.id === id);
  if (!todo) return res.status(404).json({ success: false, error: "Todo not found" });
  res.json({ success: true, data: todo });
});


app.post("/todos", (req, res) => {
  const { title, description = "", completed = false } = req.body || {};
  if (!title || typeof title !== "string" || !title.trim()) {
    return res.status(400).json({ success: false, error: "title is required and must be a non-empty string" });
  }
  const newTodo = {
    id: uuidv4(),
    title: title.trim(),
    description: description.toString(),
    completed: !!completed,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  const todos = readTodos();
  todos.push(newTodo);
  writeTodos(todos);
  res.status(201).json({ success: true, data: newTodo });
});


app.put("/todos/:id", (req, res) => {
  const id = req.params.id;
  const { title, description, completed } = req.body || {};
  const todos = readTodos();
  const idx = todos.findIndex((t) => t.id === id);
  if (idx === -1) return res.status(404).json({ success: false, error: "Todo not found" });

  if (title !== undefined) {
    if (!title || typeof title !== "string" || !title.trim()) {
      return res.status(400).json({ success: false, error: "title must be a non-empty string" });
    }
    todos[idx].title = title.trim();
  }
  if (description !== undefined) todos[idx].description = description.toString();
  if (completed !== undefined) todos[idx].completed = !!completed;
  todos[idx].updatedAt = new Date().toISOString();
  writeTodos(todos);
  res.json({ success: true, data: todos[idx] });
});


app.delete("/todos/:id", (req, res) => {
  const id = req.params.id;
  const todos = readTodos();
  const idx = todos.findIndex((t) => t.id === id);
  if (idx === -1) return res.status(404).json({ success: false, error: "Todo not found" });
  const removed = todos.splice(idx, 1)[0];
  writeTodos(todos);
  res.json({ success: true, data: removed });
});



app.get("/proxy/users", async (req, res) => {
  if (!global.fetch) {
    return res.status(500).json({ success: false, error: "fetch unavailable on this Node runtime; install node-fetch or upgrade Node" });
  }

  try {
    const page = req.query.page || 1;
    const url = `https://reqres.in/api/users?page=${encodeURIComponent(page)}`;


    const apiKey = process.env.REQRES_API_KEY;

    const headers = {
      Accept: "application/json",
      
    };
    if (apiKey) {
      
      headers["Authorization"] = `Bearer ${apiKey}`;
      
    }

    const resp = await fetch(url, { headers });
    
    const body = await resp.text();
    
    try {
      const json = JSON.parse(body);
      res.status(resp.status).json(json);
    } catch (e) {
      res.status(resp.status).send(body);
    }
  } catch (err) {
    console.error("proxy error", err);
    res.status(500).json({ success: false, error: "proxy failed" });
  }
});


const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Todo API running on port ${PORT}`);
});
