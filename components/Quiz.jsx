import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Question from './Question';

// Компонент Quiz:
// - Загружает список квизов и выбирает нужный по `quizId`.
// - Нормализует формат вопросов к тому, что ожидает компонент `Question`.
// - Отслеживает текущий вопрос (`currentIndex`) и счёт (`score`).
// - После окончания квиза редиректит на страницу результата и передаёт счёт.
export default function Quiz({ quizId }) {
  // `quiz` — объект вида: { id, title, questions: [{ text, options: [{text, isCorrect}] }] }
  const [quiz, setQuiz] = useState(null);
  // Индекс текущего вопроса (0-based)
  const [currentIndex, setCurrentIndex] = useState(0);
  // Накопленный счёт (количество правильных ответов)
  const [score, setScore] = useState(0);
  // next/router используется для навигации после окончания теста
  const router = useRouter();

  useEffect(() => {
    // Ждём, пока будет передан `quizId` из роута
    if (!quizId) return;

    // Получаем все квизы с сервера (локальный API `pages/api/quizzes.js`)
    fetch('/api/quizzes')
      .then(res => res.json())
      .then(data => {
        // Находим квиз по id (в data id может быть строкой или числом)
        const raw = data.find(q => q.id.toString() === quizId);
        if (!raw) {
          // Если квиз не найден — оставляем null (можно показать 404/сообщение пользователю)
          setQuiz(null);
          return;
        }

        // Нормализуем данные вопросов к виду, который ожидает `Question`:
        //  - поле `question` переименовываем в `text` (если нужно)
        //  - в `options` преобразуем значения в объекты { text, isCorrect }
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

  // Обработчик выбора ответа
  // `isCorrect` — булево значение для выбранной опции
  // `nextScore` рассчитываем локально, чтобы корректно передать значение в роут
  // (setState асинхронный, поэтому передаём вычисленное значение)
  const handleAnswer = (isCorrect) => {
    const nextScore = isCorrect ? score + 1 : score;
    if (isCorrect) setScore(prev => prev + 1);

    // Если есть следующий вопрос — просто увеличиваем индекс
    if (currentIndex < quiz.questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      // Иначе переходим на страницу результатов и передаём счёт через query
      router.push({
        pathname: `/result/${quizId}`,
        query: { score: nextScore },
      });
    }
  };

  return (
    <div className="quiz-container">
      <div className="header">
        <h1>{quiz.title}</h1>
      </div>
      <div className="question-section">
        <Question question={quiz.questions[currentIndex]} onAnswer={handleAnswer} />
        <p className="quiz-meta">Question {currentIndex + 1} of {quiz.questions.length}</p>
      </div>
    </div>
  );
}
