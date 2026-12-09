import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

app.post('/api/briefing', async (req, res) => {
  const d = req.body || {};
  const fields = {};
  ['nome','area','nacionalidade','email','contacto','regioes','cidadePrincipal',
   'dias','horario','emergencias','servicos','orcamento','experiencia',
   'totalTrabalhos','trabalhosMes','avaliacoes','timestamp']
    .forEach(k => { fields[k] = String(d[k] ?? ''); });

  try {
    const r = await fetch(
      `https://api.airtable.com/v0/${process.env.AIRTABLE_BASE_ID}/Respostas`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.AIRTABLE_TOKEN}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ fields })
      }
    );
    if (!r.ok) return res.status(502).json({ error: await r.text() });
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: 'falha ao contactar o Airtable' });
  }
});

app.get(['/', '/Briefing.html'], (_req, res) => {
  res.sendFile(path.join(__dirname, 'Briefing.html'));
});

app.use((_req, res) => {
  res.sendFile(path.join(__dirname, 'Briefing.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://0.0.0.0:${PORT}`);
});
