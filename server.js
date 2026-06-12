import express from 'express';

const app = express();
app.use(express.json());

const recados = [
  { id: 1, autor: 'Shalana', texto: 'Primeiro recado do mural!' }
];

app.get('/recados', (req, res) => {
  res.status(200).json(recados);
});

app.post('/recados', (req, res) => {
  const { autor, texto } = req.body;

  if (!autor || !texto) {
    return res.status(400).json({ erro: 'Os campos autor e texto são obrigatórios.' });
  }

  const novoRecado = {
    id: recados.length + 1,
    autor: autor,
    texto: texto
  };

  recados.push(novoRecado);
  res.status(201).json(novoRecado);
});

app.listen(3000, () => {
  console.log('API de recados em http://localhost:3000');
});
