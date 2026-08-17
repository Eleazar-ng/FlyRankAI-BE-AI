import express from 'express';
import swaggerUi from 'swagger-ui-express';
import swaggerDocument from './openapi.json' with { type: "json" };
import Database from 'better-sqlite3';

const app = express();
const port = 3000;

// Initialize Database
const db = new Database('tasks.db');

function initDBTable() {
  // Create table
  db.exec(`
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      done BOOLEAN NOT NULL DEFAULT 0
    )
  `);

  // Check current count
  const { count } = db.prepare('SELECT COUNT(*) as count FROM tasks').get();

  if (count === 0) {
    const insert = db.prepare('INSERT INTO tasks (title, done) VALUES (?, ?)');

    const seedData = [
      ['Do Laundries', 0],
      ['Do Devotion', 1],
      ['Pepare Workstation',0]
    ];

    // Use a transaction for fast batch insertion
    const insertMany = db.transaction((tasks) => {
      for (const task of tasks) {
        insert.run(...task);
      }
    });

    insertMany(seedData);
    console.log('Database initialized with 3 default records.');
  }
}

initDBTable();
// To parse JSON request body
app.use(express.json());

// Serve the interactive Swagger UI API documentation
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Tasks
const TASKS = [
  { id: 1, title: 'Do Laundries', done: false },
  { id: 2, title: 'Do Devotion', done: true },
  { id: 3, title: 'Pepare Workstation', done: false },
];

// Root endpoint - Stage 1
app.get('/', (req, res) => {
  res.json({ 
    "name": "Task API", 
    "version": "1.0", 
    "endpoints": ["/tasks"] 
  });
});

// Health endpoint - Stage 1
app.get('/health', (req, res) => {
  res.json({ 
    "status": "ok" 
  });
});

// Tasks endpoint - Stage 2
app.get('/tasks', (req, res) => {
  let {done} = req.query;
  let tasks

  if(done == undefined){
    tasks = db.prepare('SELECT * FROM tasks').all();
  }else{
    if(!["true","false"].includes(done)){
      return res.status(400).json({
        "error": "Invalid value entered for done. Expected boolean values: true or false"
      })
    }

    done = done == "true" ? 1 : 0
    tasks = db.prepare('SELECT * FROM tasks WHERE done = ?').all(done);
  }
  
  const formattedTasks = tasks.map(task => ({
      ...task,
      done: Boolean(task.done)
    }));

    res.json(formattedTasks);
});

// Per Task endpoint - Stage 2
app.get('/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const task = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id);
  if(!task){
    return res.status(404).json({
      "error": `Task not found`
    });
  }

  return res.json({...task, done: Boolean(task.done) });
});

// Create Task endpoint - Stage 3
app.post('/tasks', (req, res) => {
  const {title} = req.body;

  if(title == undefined || title.length == 0){
    return res.status(400).json({
      "error": "Title is missing or empty"
    })
  }

  const insert = db.prepare('INSERT INTO tasks (title) VALUES (?)');
  const result = insert.run(title)

  const newTask = db.prepare('SELECT * FROM tasks WHERE id = ?').get(result.lastInsertRowid);

  return res.status(201).json({...newTask, done: Boolean(newTask.done)})
});

// Update Task endpoint -  Stage 4
app.put("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  let {title, done} = req.body;

  const task = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id);
  if(!task){
    return res.status(404).json({
      "error": `Task not found`
    });
  }

  if(title == undefined && done == undefined){
      return res.status(400).json({
      "error": `Title & Done are missing. Requires at least one of them.`
    });
  }

  if(title != undefined){
    if(title.length == 0){
      return res.status(400).json({
        "error": "Title is empty"
      })
    }
  }

  if(done != undefined){
    if(![true,false].includes(done)){
      return res.status(400).json({
        "error": "Invalid value entered for done. Expected boolean values: true or false"
      })
    }
  }

  title = title ?? task.title
  done = done != undefined ? +done : task.done

  const result = db.prepare('UPDATE tasks SET title = ?, done = ? WHERE id = ?').run(title, done, id);

  const updatedTask = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id);

  return res.json({...updatedTask, done: Boolean(updatedTask.done) });
})

// Delete Task endpoint -  Stage 4
app.delete("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const task = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id);
  if(!task){
    return res.status(404).json({
      "error": `Task ${id} not found`
    });
  }

  db.prepare('DELETE FROM tasks WHERE id = ?').run(id);
  return res.status(204).json();
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});