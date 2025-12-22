import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Question from './Question';

export default function Quiz({ quizId }) {
  const [quiz, setQuiz] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const router = useRouter();

  useEffect(() => {
    if (!quizId) return;

    fetch('/api/quizzes')
      .then(res => res.json())
      .then(data => {
        // Приводим id к строке, чтобы совпадал с quizId
        const raw = data.find(q => q.id.toString() === quizId);
        if (!raw) {
          setQuiz(null);
          return;
        }

        // Нормализуем формат вопросов к тому, что ожидает компонент Question
        const selectedQuiz = {
          ...raw,
          questions: (raw.questions || []).map(q => ({
            text: q.text ?? q.question,
            options: (q.options || []).map(opt => ({ text: opt, isCorrect: opt === q.answer }))
          }))
        };

        setQuiz(selectedQuiz);
      })
      .catch(err => console.error('Error fetching quiz:', err));
  }, [quizId]);

  if (!quiz) return <div>Loading quiz...</div>;

  const handleAnswer = (isCorrect) => {
    // Рассчитываем следующий счёт синхронно, чтобы корректно передать его в результат
    const nextScore = isCorrect ? score + 1 : score;
    if (isCorrect) setScore(prev => prev + 1);

    if (currentIndex < quiz.questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      router.push({
        pathname: `/result/${quizId}`,
        query: { score: nextScore },
      });
    }
  };

  return (
    <div>
      <h1>{quiz.title}</h1>
      <Question question={quiz.questions[currentIndex]} onAnswer={handleAnswer} />
      <p>Question {currentIndex + 1} of {quiz.questions.length}</p>
    </div>
  );
}
