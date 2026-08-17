# Task API

A simple Express CRUD API for managing tasks.

## Getting started

Install dependencies:

```bash
npm install
```

Start the server:

```bash
node app
```

The API runs at `http://localhost:3000`.

OpenAPI docs (Swagger UI) are at [http://localhost:3000/docs](http://localhost:3000/docs). The spec lives in `openapi.json`.

## Endpoints

### `GET /`

Returns metadata about the API.

**Response**

```json
{
  "name": "Task API",
  "version": "1.0",
  "endpoints": ["/tasks"]
}
```

**Example**

```bash
curl http://localhost:3000/
```

### `GET /health`

Health check endpoint.

**Response**

```json
{
  "status": "ok"
}
```

**Example**

```bash
curl http://localhost:3000/health
```

### `GET /tasks`

Returns all tasks.

**Response**

```json
[
  { "id": 1, "title": "Buy groceries", "done": false },
  { "id": 2, "title": "Walk the dog", "done": true },
  { "id": 3, "title": "Read a book", "done": false }
]
```

**Example**

```bash
curl http://localhost:3000/tasks
```

### `GET /tasks/:id`

Returns a single task by id.

**Response (200)**

```json
{ "id": 1, "title": "Buy groceries", "done": false }
```

**Response (404)**

```json
{ "error": "Task 99 not found" }
```

**Example**

```bash
curl http://localhost:3000/tasks/1
curl http://localhost:3000/tasks/99
```

### `POST /tasks`

Creates a new task.

**Request body**

```json
{ "title": "Buy milk" }
```

**Response (201)**

```json
{ "id": 4, "title": "Buy milk", "done": false }
```

**Response (400)**

```json
{ "error": "title is required and cannot be empty" }
```

**Example**

```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy milk"}'
```

### `PUT /tasks/:id`

Updates a task's `title` and/or `done`. Send one or both fields; omitted fields stay unchanged.

**Request body**

```json
{ "title": "Buy oat milk", "done": true }
```

**Response (200)**

```json
{ "id": 1, "title": "Buy oat milk", "done": true }
```

**Response (400)**

```json
{ "error": "request body must include title and/or done" }
```

**Response (404)**

```json
{ "error": "Task 99 not found" }
```

**Example**

```bash
curl -X PUT http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"done": true}'
```

### `DELETE /tasks/:id`

Deletes a task.

**Response (204)**

Empty body — success, nothing to return.

**Response (404)**

```json
{ "error": "Task 99 not found" }
```

**Example**

```bash
curl -X DELETE http://localhost:3000/tasks/1
```

## FAQ

### Why was SQLite chosen?
* **Zero Configuration:** SQLite is a serverless, file-based database that runs locally without needing a separate database service (like PostgreSQL or MySQL) setup or managed.
* **Lightweight & Fast:** Ideal for local development, small-to-medium applications, and rapid prototyping.
* **Portability:** The entire database lives in a single file, making it easy to back up, transfer, and commit within the repository structure.

### Where is the database file stored?
The SQLite database file is stored locally in the root directory:

```text
./tasks.db
```

## How to Start the Express.js Application

This guide provides step-by-step instructions on how to set up, configure, and run the application.

### 📋 Prerequisites

Before starting, ensure you have the following software installed on your machine:

- **Node.js**: `v18.0.0` or higher
- **npm**: `v9.0.0` or higher (comes bundled with Node.js)

To verify your local installation, run:

```bash
node -v
npm -v
```

---

### 1. Clone or Download the Repository

If using Git, clone the project repository to your local computer:

```bash
git clone https://github.com/Eleazar-ng/FlyRankAI-BE-AI.git
```

---

### 2. Install Project Dependencies

Run `npm install` to install Express, SQLite3 driver (`sqlite3` / `better-sqlite3`), dotenv, and other required npm packages:

```bash
npm install
```

---

### 3. Launch the Application

```bash
node app.js
```

---

### 🌐 Verifying the Installation

Once the application is running, you will see output similar to:

```text
[Server] Express app running on http://localhost:3000
[Database] Connected to SQLite database at ./tasks.db
```

Test the setup by sending a GET request to the API status endpoint:

```bash
curl http://localhost:3000
```

Or open `http://localhost:3000` directly in your browser.

## Database Viewer Screenshot
![Database viewer screenshot](SQLviewer.png)

### SQL Query Example
```text
SELECT * FROM tasks;
```