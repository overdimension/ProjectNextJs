import { useRouter } from 'next/router';
import Link from 'next/link';
import quizzes from '../../data/quizzes.json';

export default function ResultPage() {
  const router = useRouter();
  const { id } = router.query;

  if (!id) return (
    <div className="container">
      <p style={{ color: 'white', fontSize: '1.2rem' }}>Loading...</p>
    </div>
  );

  const quiz = quizzes.find((q) => q.id === id);
  if (!quiz) return (
    <div className="container">
      <p style={{ color: 'white', fontSize: '1.2rem' }}>Quiz not found</p>
    </div>
  );

  let score = 0;
  if (typeof window !== 'undefined') {
    const savedResults = JSON.parse(localStorage.getItem('quizResults') || '{}');
    score = savedResults[id] || 0;
  }

  const percentage = Math.round((score / quiz.questions.length) * 100);
  let emoji = '';
  let message = '';

  if (percentage === 100) {
    emoji = '🏆';
    message = 'Perfect Score!';
  } else if (percentage >= 80) {
    emoji = '⭐';
    message = 'Excellent!';
  } else if (percentage >= 60) {
    emoji = '👍';
    message = 'Good Job!';
  } else {
    emoji = '📚';
    message = 'Keep Learning!';
  }

  return (
    <div className="container">
      <div className="quiz-container">
        <div style={{ textAlign: 'center' }}>
          <h1 style={{ color: '#333', marginBottom: '0.5rem' }}>{emoji} {quiz.title}</h1>
          <p style={{ color: '#666', fontSize: '0.95rem', marginTop: 0 }}>Results</p>
        </div>
        
        <div style={{
          textAlign: 'center',
          margin: '2rem 0',
          padding: '2.5rem 2rem',
          backgroundColor: '#f8f9ff',
          borderRadius: '12px',
          borderLeft: '4px solid #667eea'
        }}>
          <div style={{ fontSize: '4rem', marginBottom: '0.5rem' }}>{percentage}%</div>
          <p style={{ fontSize: '1.3rem', color: '#667eea', fontWeight: 'bold', margin: 0 }}>
            {message}
          </p>
          <p style={{ fontSize: '1.1rem', marginTop: '1rem', color: '#333' }}>
            You scored <strong>{score}</strong> out of <strong>{quiz.questions.length}</strong>
          </p>
        </div>

        <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
          <button onClick={() => router.push(`/quiz/${id}`)} style={{ flex: 1 }}>
            Try Again
          </button>
          <Link href="/" style={{
            flex: 1,
            padding: '0.75rem 1.5rem',
            backgroundColor: '#e0e0e0',
            color: '#333',
            borderRadius: '8px',
            textAlign: 'center',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.3s ease'
          }}>
            Home
          </Link>
        </div>
      </div>
    </div>
  );
}
