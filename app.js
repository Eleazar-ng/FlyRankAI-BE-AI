import express from 'express';

const app = express();
const port = 3000;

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
  res.json(TASKS);
});

// Per Task endpoint - Stage 2
app.get('/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const task = TASKS.find((task) => task.id == id)
  if(!task){
    return res.status(404).json({
      "error": `Task ${id} not found`
    });
  }

  return res.json(task);
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});