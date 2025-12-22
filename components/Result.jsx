import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

export default function Result({ quizId, score }) {
  const [message, setMessage] = useState('');
  const [allResults, setAllResults] = useState([]);
  const router = useRouter();

  // Отправка текущего результата на сервер
  useEffect(() => {
    fetch('/api/results', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ quizId, score }),
    })
      .then(res => res.json())
      .then(data => setMessage(data.message))
      .catch(() => setMessage('Error saving result'));
  }, [quizId, score]);

  // Получение всех результатов с сервера
  useEffect(() => {
    fetch('/api/results')
      .then(res => res.json())
      .then(data => setAllResults(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h1>Quiz Result</h1>
      <p>Your score: {score}</p>
      <p>{message}</p>

      <h2>All Results:</h2>
      <ul>
        {allResults.map((r, idx) => (
          <li key={idx}>
            Quiz {r.quizId}: {r.score} points ({new Date(r.date).toLocaleString()})
          </li>
        ))}
      </ul>

      <button onClick={() => router.push('/')}>Back to Home</button>
    </div>
  );
}
