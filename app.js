import express from 'express';
import swaggerUi from 'swagger-ui-express';
import swaggerDocument from './openapi.json' with { type: "json" };

const app = express();
const port = 3000;

// To parse JSON request body
app.use(express.json());

// Serve the interactive Swagger UI API documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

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

// Create Task endpoint - Stage 3
app.post('/tasks', (req, res) => {
  const {title} = req.body;

  if(title == undefined || title.length == 0){
    return res.status(400).json({
      "error": "Title is missing or empty"
    })
  }

  const indexes = TASKS.map((task) => task.id);
  const max = Math.max(...indexes);
  let newTask = {
    id: max + 1,
    title,
    done: false
  }

  TASKS.push(newTask)
  return res.status(201).json(newTask)
});

// Update Task endpoint -  Stage 4
app.put("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const {title, done} = req.body;

  const task = TASKS.find((task) => task.id == id)
  if(!task){
    return res.status(404).json({
      "error": `Task ${id} not found`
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
    }else{
      task.title = title;
    }
  }

    
  if(done != undefined){
    if(![true,false].includes(done)){
      return res.status(400).json({
        "error": "Invalid value entered for done. Expected boolean values: true or false"
      })
    } else {
      task.done = done
    }
  }

  return res.status(200).json(task)
})

// Delete Task endpoint -  Stage 4
app.delete("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const task = TASKS.find((task) => task.id == id)
  if(!task){
    return res.status(404).json({
      "error": `Task ${id} not found`
    });
  }

  const taskIndex = TASKS.findIndex(task => task.id === id)
  TASKS.splice(taskIndex,1);

  return res.status(204).json();
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});