# API de Recados

## Sobre

API REST simples de mural de recados construída com Node.js e Express. Os dados ficam em memória, ideal para aprender rotas HTTP, JSON e validação.

## Objetivo

Praticar backend com Express: leitura e criação de recursos via GET e POST.

## Rotas

| Método | Rota | Descrição | Status |
|--------|------|-----------|--------|
| GET | `/recados` | Lista todos os recados | 200 |
| POST | `/recados` | Cria um recado novo | 201 ou 400 |

## Tecnologias

- Node.js
- Express
- JavaScript (ES Modules)

## Como rodar

```powershell
cd D:\Desktop\api-recados
npm install
node server.js
```

Acesse `http://localhost:3000/recados` no navegador.

## Testar POST

No console do navegador (F12):

```javascript
fetch('http://localhost:3000/recados', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ autor: 'Você', texto: 'Meu primeiro POST!' })
})
  .then((r) => r.json())
  .then(console.log);
```

## Autora

Shalana Xavier — [@shalana-dev](https://github.com/shalana-dev)
