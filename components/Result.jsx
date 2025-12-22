import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

export default function Result({ quizId, score }) {
  const [message, setMessage] = useState('');
  const [allResults, setAllResults] = useState([]);
  const router = useRouter();

  // POST: отправляем текущий результат на сервер.
  // В продакшене это должен быть защищённый запрос к бэкенду с авторизацией, а
  // также записью в БД. Здесь используется простой in-memory эндпоинт для примера.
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

  // GET: получаем все ранее сохранённые результаты (in-memory)
  useEffect(() => {
    fetch('/api/results')
      .then(res => res.json())
      .then(data => setAllResults(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="quiz-container">
      <div className="header">
        <h1>Quiz Result</h1>
      </div>

      <p style={{ textAlign: 'center', fontSize: '1.5rem', marginBottom: '1rem' }}>
        Your score: {score}
      </p>
      <p style={{ textAlign: 'center', marginBottom: '2rem' }}>{message}</p>

      <h2 style={{ textAlign: 'center', marginBottom: '1rem' }}>All Results:</h2>
      <ul style={{ maxWidth: '400px', margin: '0 auto', padding: 0 }}>
        {allResults.map((r, idx) => (
          <li
            key={idx}
            style={{
              backgroundColor: '#f5f5f5',
              padding: '0.75rem 1rem',
              borderRadius: '8px',
              marginBottom: '0.5rem',
              textAlign: 'center',
              boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
            }}
          >
            Quiz {r.quizId}: {r.score} points ({new Date(r.date).toLocaleString()})
          </li>
        ))}
      </ul>

      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <button onClick={() => router.push('/')}>Back to Home</button>
      </div>
    </div>
  );
}
