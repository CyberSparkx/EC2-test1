const express = require('express');
const app = express();

app.set('view engine', 'ejs');

const todos = [
  { id: 1, title: 'Buy groceries', description: 'Get milk, bread, and eggs', completed: false },
  { id: 2, title: 'Walk the dog', description: 'Take the dog for a 30-minute walk', completed: true },
  { id: 3, title: 'Finish project', description: 'Complete the Node.js backend project', completed: false },
  { id: 4, title: 'Read a book', description: 'Read chapter 5 of the novel', completed: false },
  { id: 5, title: 'Call mom', description: 'Call mom to check in', completed: true },
  { id: 6, title: 'Exercise', description: 'Do 30 minutes of cardio', completed: false }
];

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/todos', (req, res) => {
  res.json(todos);
});

app.get('/route', (req, res) => {
  res.render('index', { todos });
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});