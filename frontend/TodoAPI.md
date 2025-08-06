# 📝 Todo List API

A simple REST API for managing to-do tasks using **Node.js**, **Express**, and **MongoDB**.

---

## 🚀 Base URL

http://localhost:8000/api/todos

---

## 📦 Endpoints

### ✅ Add a new todo

**POST** `/add`

- Creates a new todo task

**Request Body (JSON):**

```json
{
  "text": "Finish homework"
}

Response:
{
  "_id": "6892ff3864c623528662214f",
  "text": "Finish homework",
  "completed": false,
  "createdAt": "...",
  "updatedAt": "..."
}

📄 Get all todos
GET /get

Returns a list of all todos

Response:

json

[
  {
    "_id": "6892ff3864c623528662214f",
    "text": "Finish homework",
    "completed": false,
    "createdAt": "...",
    "updatedAt": "..."
  },
  ...
]

🔁 Toggle todo completion
PATCH /:id/toggle

Toggles the completed status of a todo

URL Example:


/6892ff3864c623528662214f/toggle
Response:


json:
{
  "_id": "6892ff3864c623528662214f",
  "text": "Finish homework",
  "completed": true,
  "createdAt": "...",
  "updatedAt": "..."
}
❌ Delete a todo
DELETE /:id

Deletes a specific todo by ID

URL Example:


/6892ff3864c623528662214f
Response:

{ "message": "Todo deleted" }

🛠 Tech Stack
Node.js + Express

MongoDB + Mongoose

CORS enabled

JSON API

📬 Testing in Postman
Use Postman to:

Send a POST request with raw JSON body to /add

Get todos with a GET request to /get

Toggle completion with PATCH /:id/toggle

Delete todos with DELETE /:id

📁 Folder Structure

backend/
├── models/
│   └── Todo.js
├── controllers/
│   └── todoController.js
├── routes/
│   └── todoRoutes.js
├── server.js
✅ Run the Server

npm install
node server.js
Make sure MongoDB is running locally (or configure MongoDB Atlas if preferred).

 Author
Created by [hania]