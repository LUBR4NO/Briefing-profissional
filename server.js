import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.get(['/', '/Briefing.html'], (_req, res) => {
  res.sendFile(path.join(__dirname, 'Briefing.html'));
});

app.use((_req, res) => {
  res.sendFile(path.join(__dirname, 'Briefing.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://0.0.0.0:${PORT}`);
});
