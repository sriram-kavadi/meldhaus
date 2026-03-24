/**
 * MELD HAUS — Express Server
 * Premium café website backend
 */

const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// ─── View Engine Setup ────────────────────────────────────────────────────────
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// ─── Static Files ─────────────────────────────────────────────────────────────
app.use(express.static(path.join(__dirname, 'public')));

// ─── Routes ───────────────────────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.render('index', {
    title: 'MELD HAUS — Hyderabad\'s Most Electrifying Café',
    description: 'Premium dark café experience in Hyderabad. Reserve your table now.',
  });
});

// ─── 404 Handler ──────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).send('<h1 style="color:white;background:#0B0B0B;text-align:center;padding:4rem;font-family:sans-serif;">404 — Page Not Found</h1>');
});

// ─── Start Server ─────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🔥 MELD HAUS server running → http://localhost:${PORT}\n`);
});
