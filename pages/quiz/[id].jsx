import { useRouter } from 'next/router';
import Link from 'next/link';
import quizzes from '../../data/quizzes.json';
import Quiz from '../../components/Quiz';

export default function QuizPage() {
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

  return (
    <div className="container">
      <Link href="/" style={{ alignSelf: 'flex-start', marginBottom: '2rem', color: 'white', fontSize: '1rem' }}>← Back to Home</Link>
      <div className="quiz-container">
        <h1 style={{ color: '#333' }}>{quiz.title}</h1>
        <Quiz quiz={quiz} />
      </div>
    </div>
  );
}