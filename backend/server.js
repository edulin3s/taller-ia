// Simple Express backend for storing formulas
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 4000;
const DB_PATH = path.join(__dirname, 'formulas.json');

app.use(cors());
app.use(bodyParser.json());

// Load formulas from file
function loadFormulas() {
  if (!fs.existsSync(DB_PATH)) return [];
  return JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
}

// Save formulas to file
function saveFormulas(formulas) {
  fs.writeFileSync(DB_PATH, JSON.stringify(formulas, null, 2));
}


// Get all formulas
app.get('/api/formulas', (req, res) => {
  res.json(loadFormulas());
});

// Add new formula
app.post('/api/formulas', (req, res) => {
  const formulas = loadFormulas();
  formulas.push(req.body);
  saveFormulas(formulas);
  res.status(201).json({ ok: true });
});

// Edit formula by index
app.put('/api/formulas/:index', (req, res) => {
  const formulas = loadFormulas();
  const idx = parseInt(req.params.index, 10);
  if (isNaN(idx) || idx < 0 || idx >= formulas.length) {
    return res.status(404).json({ error: 'Fórmula no encontrada' });
  }
  formulas[idx] = req.body;
  saveFormulas(formulas);
  res.json({ ok: true });
});

// Delete formula by index
app.delete('/api/formulas/:index', (req, res) => {
  const formulas = loadFormulas();
  const idx = parseInt(req.params.index, 10);
  if (isNaN(idx) || idx < 0 || idx >= formulas.length) {
    return res.status(404).json({ error: 'Fórmula no encontrada' });
  }
  formulas.splice(idx, 1);
  saveFormulas(formulas);
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
