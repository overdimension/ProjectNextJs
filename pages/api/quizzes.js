import quizzes from '../../data/quizzes.json';

export default function handler(req, res) {
  if (req.method === 'GET') {
    res.status(200).json(quizzes);
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
}
