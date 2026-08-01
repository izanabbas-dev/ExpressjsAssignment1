import express from 'express';

const app = express();
const PORT = 3000;

app.use(express.json());

// GET - Retrieve all users
app.get('/users', (req, res) => {
  res.send('GET Request: Retrieve all users');
});

// POST - Create a new user
app.post('/users', (req, res) => {
  res.send('POST Request: Create a new user');
});

// PUT - Update a full user
app.put('/users/:id', (req, res) => {
  res.send(`PUT Request: Update entire user with ID ${req.params.id}`);
});

// PATCH - Update only the user's email
app.patch('/users/:id/email', (req, res) => {
  res.send(`PATCH Request: Update only the email for user with ID ${req.params.id}`);
});

// DELETE - Remove a user
app.delete('/users/:id', (req, res) => {
  res.send(`DELETE Request: Remove user with ID ${req.params.id}`);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});