import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Question from './Question';

export default function Quiz({ quizId }) {
  const [quiz, setQuiz] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const router = useRouter();

  useEffect(() => {
    if (!quizId) return; // ждем quizId

    fetch('/api/quizzes')
      .then(res => res.json())
      .then(data => {
        const selectedQuiz = data.find(q => q.id.toString() === quizId);
        setQuiz(selectedQuiz);
      })
      .catch(err => console.error('Error fetching quiz:', err));
  }, [quizId]);

  if (!quiz) return <div>Loading quiz...</div>;

  const handleAnswer = (isCorrect) => {
    if (isCorrect) setScore(prev => prev + 1);

    if (currentIndex < quiz.questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      router.push({
        pathname: `/result/${quizId}`,
        query: { score },
      });
    }
  };

  return (
    <div>
      <h1>{quiz.title}</h1>
      <Question 
        question={quiz.questions[currentIndex]} 
        onAnswer={handleAnswer} 
      />
      <p>
        Question {currentIndex + 1} of {quiz.questions.length}
      </p>
    </div>
  );
}
