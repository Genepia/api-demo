const express = require('express');
const app = express();

app.use(express.json());

function sumar(a, b) {
  return a + b;
}

app.get('/', (req, res) => {
  res.status(200).json({
    service: 'api demo',
    status: 'ok',
    version: process.env.APP_VERSION || '1.0.0'
  });
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'healthy', uptime: process.uptime() });
});

app.get('/api/suma', (req, res) => {
  const a = Number(req.query.a);
  const b = Number(req.query.b);
  if (Number.isNaN(a) || Number.isNaN(b)) {
    return res.status(400).json({ error: 'Parametros invalidos' });
  }
  return res.status(200).json({ resultado: sumar(a, b) });
});

module.exports = { app, sumar };
