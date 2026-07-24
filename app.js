import express from 'express';

const app = express();
const port = 3000;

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

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});