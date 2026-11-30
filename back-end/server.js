const express = require('express');
// SQLite nativo do Node (22.13+). Não precisa compilar nada nem instalar Visual Studio.
const { DatabaseSync } = require('node:sqlite');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// O banco fica em back-end/estudos.db (criado sozinho e fora do Git).
const db = new DatabaseSync(path.join(__dirname, 'estudos.db'));
db.exec('PRAGMA journal_mode = WAL');

db.exec(`
  CREATE TABLE IF NOT EXISTS app_state (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    data TEXT NOT NULL,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  )
`);

// Estado inicial compatível com as informações que o frontend utiliza.
const initialState = {
  level: 1,
  xp: 0,
  streak: 0,
  lastStudyDate: null,
  dailyGoalMinutes: 180,
  dailyStudiedMinutes: 0,
  dailyDate: null,
  cyclesToday: 0,
  tasks: [],
  flashcards: [],
  playerVolume: 50,
  week: {
    weekKey: null,
    totalMinutes: 0,
    tasksCompleted: 0,
    subjects: {}
  }
};

const readState = db.prepare('SELECT data FROM app_state WHERE id = 1');
const insertInitialState = db.prepare(
  'INSERT INTO app_state (id, data) VALUES (1, ?)'
);

if (!readState.get()) {
  insertInitialState.run(JSON.stringify(initialState));
}

app.use(express.json({ limit: '5mb' }));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Servidor Espartanos Study funcionando.' });
});

// Entrega ao frontend o estado atualmente salvo no SQLite.
app.get('/api/state', (req, res) => {
  try {
    const row = readState.get();
    res.json(JSON.parse(row.data));
  } catch (error) {
    console.error('Erro ao ler o estado:', error);
    res.status(500).json({ error: 'Não foi possível ler os dados.' });
  }
});

// Salva as alterações enviadas pelo frontend.
app.put('/api/state', (req, res) => {
  const data = req.body;

  if (
    !data ||
    typeof data !== 'object' ||
    Array.isArray(data) ||
    !Array.isArray(data.tasks) ||
    !Array.isArray(data.flashcards) ||
    !data.week ||
    typeof data.week !== 'object' ||
    Array.isArray(data.week)
  ) {
    return res.status(400).json({ error: 'Formato de dados inválido.' });
  }

  try {
    db.prepare(`
      UPDATE app_state
      SET data = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = 1
    `).run(JSON.stringify(data));

    res.json({ ok: true, message: 'Dados salvos com sucesso.' });
  } catch (error) {
    console.error('Erro ao salvar o estado:', error);
    res.status(500).json({ error: 'Não foi possível salvar os dados.' });
  }
});

// Disponibiliza o frontend (HTML, CSS, JavaScript e áudios) da pasta frontend/.
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// Erros do express.json (corpo grande demais ou JSON inválido).
app.use((err, req, res, next) => {
  if (err.type === 'entity.too.large') {
    return res.status(413).json({ error: 'Dados grandes demais para salvar.' });
  }
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'JSON inválido.' });
  }
  next(err);
});

app.listen(PORT, () => {
  console.log(`Espartanos Study rodando em http://localhost:${PORT}`);
});
