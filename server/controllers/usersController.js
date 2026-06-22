const { v4: uuidv4 } = require('uuid');

// In-memory store (simulates a simple DB for demo purposes)
const users = [
  { id: '1', name: 'Alice Johnson', email: 'alice@example.com', role: 'admin' },
  { id: '2', name: 'Bob Smith', email: 'bob@example.com', role: 'user' },
  { id: '3', name: 'Carol White', email: 'carol@example.com', role: 'user' },
];

const getAll = (req, res) => {
  res.json({ success: true, data: users, count: users.length });
};

const getById = (req, res) => {
  const user = users.find(u => u.id === req.params.id);
  if (!user) {
    return res.status(404).json({ success: false, error: 'User not found' });
  }
  res.json({ success: true, data: user });
};

const create = (req, res) => {
  const { name, email, role = 'user' } = req.body;
  if (!name || !email) {
    return res.status(400).json({ success: false, error: 'name and email are required' });
  }
  const newUser = { id: uuidv4(), name, email, role };
  users.push(newUser);
  res.status(201).json({ success: true, data: newUser });
};

const update = (req, res) => {
  const index = users.findIndex(u => u.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, error: 'User not found' });
  }
  users[index] = { ...users[index], ...req.body, id: req.params.id };
  res.json({ success: true, data: users[index] });
};

const remove = (req, res) => {
  const index = users.findIndex(u => u.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, error: 'User not found' });
  }
  const removed = users.splice(index, 1)[0];
  res.json({ success: true, data: removed });
};

module.exports = { getAll, getById, create, update, remove };
