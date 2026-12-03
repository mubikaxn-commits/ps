import express from 'express';
import serverless from 'serverless-http';

const app = express();

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.get('/api', (req, res) => {
  res.json({ message: 'Bu API punkti' });
});

app.get('/multfilim', (req, res)=>{
  res.json([
    { id: 1, name: 'Tom and Jerry', year: 1940, genre: 'Comedy', rating: 8.2 },
    { id: 2, name: 'The Lion King', year: 1994, genre: 'Animation', rating: 8.5 },
    { id: 3, name: 'Frozen', year: 2013, genre: 'Animation', rating: 7.5 },
    { id: 4, name: 'Shrek', year: 2001, genre: 'Animation', rating: 7.9 },
    { id: 5, name: 'Toy Story', year: 1995, genre: 'Animation', rating: 8.3 }
  ])
})

export const handler = serverless(app);