const jsonServer = require('json-server');
const path = require('path');
const fs = require('fs');

const server = jsonServer.create();
server.use(jsonServer.defaults());
server.use(jsonServer.bodyParser);

const dataDir = path.join(__dirname, 'data');

function readJSON(file) {
  return JSON.parse(fs.readFileSync(path.join(dataDir, file), 'utf8'));
}

function writeJSON(file, data) {
  fs.writeFileSync(path.join(dataDir, file), JSON.stringify(data, null, 2), 'utf8');
}

function getNextId(arr) {
  return arr.length > 0 ? Math.max(...arr.map(item => item.id || 0)) + 1 : 1;
}

// --- /users ---
server.get('/users', (req, res) => {
  let data = readJSON('users.json');
  Object.keys(req.query).forEach(key => {
    data = data.filter(item => String(item[key]) === String(req.query[key]));
  });
  res.json(data);
});

server.get('/users/:id', (req, res) => {
  const data = readJSON('users.json');
  const item = data.find(i => i.id === Number(req.params.id));
  item ? res.json(item) : res.status(404).json({ error: 'Not found' });
});

server.post('/users', (req, res) => {
  const data = readJSON('users.json');
  const newItem = { id: getNextId(data), ...req.body };
  data.push(newItem);
  writeJSON('users.json', data);
  res.status(201).json(newItem);
});

server.patch('/users/:id', (req, res) => {
  const data = readJSON('users.json');
  const index = data.findIndex(i => i.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Not found' });
  data[index] = { ...data[index], ...req.body };
  writeJSON('users.json', data);
  res.json(data[index]);
});

server.delete('/users/:id', (req, res) => {
  let data = readJSON('users.json');
  data = data.filter(i => i.id !== Number(req.params.id));
  writeJSON('users.json', data);
  res.json({ ok: true });
});

// --- /worklist ---
server.get('/worklist', (req, res) => {
  let data = readJSON('worklist.json');
  Object.keys(req.query).forEach(key => {
    data = data.filter(item => String(item[key]) === String(req.query[key]));
  });
  res.json(data);
});

server.get('/worklist/:id', (req, res) => {
  const data = readJSON('worklist.json');
  const item = data.find(i => i.id === Number(req.params.id));
  item ? res.json(item) : res.status(404).json({ error: 'Not found' });
});

server.post('/worklist', (req, res) => {
  const data = readJSON('worklist.json');
  const newItem = { id: getNextId(data), ...req.body };
  data.push(newItem);
  writeJSON('worklist.json', data);
  res.status(201).json(newItem);
});

server.patch('/worklist/:id', (req, res) => {
  const data = readJSON('worklist.json');
  const index = data.findIndex(i => i.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Not found' });
  data[index] = { ...data[index], ...req.body };
  writeJSON('worklist.json', data);
  res.json(data[index]);
});

server.delete('/worklist/:id', (req, res) => {
  let data = readJSON('worklist.json');
  data = data.filter(i => i.id !== Number(req.params.id));
  writeJSON('worklist.json', data);
  res.json({ ok: true });
});

// --- /work ---
server.get('/work', (req, res) => {
  let data = readJSON('works.json');
  Object.keys(req.query).forEach(key => {
    data = data.filter(item => String(item[key]) === String(req.query[key]));
  });
  res.json(data);
});

server.get('/work/:id', (req, res) => {
  const data = readJSON('works.json');
  const item = data.find(i => i.id === Number(req.params.id));
  item ? res.json(item) : res.status(404).json({ error: 'Not found' });
});

server.post('/work', (req, res) => {
  const data = readJSON('works.json');
  const newItem = { id: getNextId(data), ...req.body };
  data.push(newItem);
  writeJSON('works.json', data);
  res.status(201).json(newItem);
});

server.patch('/work/:id', (req, res) => {
  const data = readJSON('works.json');
  const index = data.findIndex(i => i.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Not found' });
  data[index] = { ...data[index], ...req.body };
  writeJSON('works.json', data);
  res.json(data[index]);
});

server.delete('/work/:id', (req, res) => {
  let data = readJSON('works.json');
  data = data.filter(i => i.id !== Number(req.params.id));
  writeJSON('works.json', data);
  res.json({ ok: true });
});

const PORT = 8184;
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Routes: /users, /worklist, /work`);
});
