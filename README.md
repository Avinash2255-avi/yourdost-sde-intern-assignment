# 💼 YourDost SDE Intern Assignment – Avinash A R

This repository contains three parts of the assignment:

| Folder | Description |
|---------|--------------|
| `/dsa` | Solution to the DSA problem (Second Largest Unique Number). |
| `/frontend` | React-based User Directory Table app. |
| `/backend` | Express.js backend for To-Do CRUD API and ReqRes proxy endpoint. |

---

##  Part 1 – DSA Problem

Problem: 
Given an array of integers, return the second largest **unique** number in the array.  
If it doesn’t exist, return `-1`.

**Example**
Input: [3, 5, 2, 5, 6, 6, 1]
Output: 5

yaml
Copy code

**Solution Language:** Python (also provided in JavaScript)

**Time Complexity:** O(n)  
**Space Complexity:** O(n)



---

## 💻 Part 2 – Frontend: User Directory Table

A React (Vite) web app that displays users fetched from the API:
http://localhost:4000/proxy/users

yaml
Copy code

### Features
-  Fetches users (via backend proxy)
-  Search by name or email  
-  Sort by first name or email  
-  Filter by email domain / first letter  
-  Pagination  
-  Loading spinner  
-  Responsive layout


---

## ⚙️ Part 3 – Backend: To-Do CRUD API + Proxy

Node.js (Express) backend that:
- Provides CRUD APIs for managing todos (`/todos`)
- Proxies user data from ReqRes API to avoid CORS or API key issues (`/proxy/users`)

GET /todos → Get all todos

GET /todos/:id → Get a single todo

POST /todos → Create a todo

PUT /todos/:id → Update a todo

DELETE /todos/:id → Delete a todo

GET /proxy/users?page=1 → Fetch users from ReqRes via proxy



---

## 🚀 Run Instructions (Quick Summary)

### Backend
```bash
cd backend
npm install
node server.js
Runs on → http://localhost:4000

Frontend
bash
Copy code
cd frontend
npm install
npm run dev