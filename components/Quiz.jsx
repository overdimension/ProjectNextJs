import { useState } from 'react';
import Question from './Question';
import { useRouter } from 'next/router';

export default function Quiz({ quiz }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const router = useRouter();

  const handleAnswer = (isCorrect) => {
    const newScore = isCorrect ? score + 1 : score;
    setScore(newScore);

    const nextIndex = currentIndex + 1;
    if (nextIndex < quiz.questions.length) {
      setCurrentIndex(nextIndex);
    } else {
      const savedResults = JSON.parse(localStorage.getItem('quizResults') || '{}');
      savedResults[quiz.id] = newScore;
      localStorage.setItem('quizResults', JSON.stringify(savedResults));

      router.push(`/result/${quiz.id}`);
    }
  };

  return (
    <div>
      <Question 
        question={quiz.questions[currentIndex]} 
        onAnswer={handleAnswer}
        currentQuestion={currentIndex + 1}
        totalQuestions={quiz.questions.length}
      />
    </div>
  );
}