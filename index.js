const express = require('express');
const { add } = require('./math');

const app = express();

app.get('/', (req, res) => res.send('CI/CD practice app chal raha hai'));
app.get('/add/:a/:b', (req, res) => {
  res.json({ result: add(Number(req.params.a), Number(req.params.b)) });
});

app.listen(3000, () => console.log('Server port 3000 par chal raha hai'));
