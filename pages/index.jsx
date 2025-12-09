import Link from 'next/link';
import quizzes from '../data/quizzes.json';

export default function Home() {
  return (
    <div className="container">
      <div className="header">
        <h1>🧠 Quiz Master</h1>
        <p style={{ color: 'white', fontSize: '1.1rem', marginTop: '1rem' }}>Test your knowledge across different topics</p>
      </div>
      <div className="quiz-list">
        {quizzes.map((quiz) => (
          <li key={quiz.id} style={{ listStyle: 'none' }}>
            <div className="quiz-card">
              <Link href={`/quiz/${quiz.id}`}>
                {quiz.title}
              </Link>
            </div>
          </li>
        ))}
      </div>
    </div>
  );
}