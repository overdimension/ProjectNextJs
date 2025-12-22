// API handler для получения списка квизов. В этом примере данные берутся
// из локального файла `data/quizzes.json`. В реальном приложении это будет
// запрос к базе данных или внешнему API.
import quizzes from '../../data/quizzes.json';

export default function handler(req, res) {
  if (req.method === 'GET') {
    res.status(200).json(quizzes);
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
}
