// В этом примере результаты хранятся в памяти (переменная `results`).
// Это удобный способ для разработки, но данные сбросятся при перезапуске сервера.
let results = []; // временное хранилище в памяти

export default function handler(req, res) {
  if (req.method === 'POST') {
    const { quizId, score } = req.body;
    if (!quizId || score == null) {
      return res.status(400).json({ message: 'quizId and score are required' });
    }
    results.push({ quizId, score, date: new Date().toISOString() });
    return res.status(201).json({ message: 'Result saved!' });
  }

  if (req.method === 'GET') {
    return res.status(200).json(results);
  }

  res.status(405).json({ message: 'Method not allowed' });
}
