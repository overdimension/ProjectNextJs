import { useRouter } from 'next/router';
import Quiz from '../../components/Quiz';

export default function QuizPage() {
  const router = useRouter();
  const { id } = router.query;

  // На этапе SSR/SSG `router.query.id` может быть ещё не заполнен — показываем Loading
  if (!id) return <div>Loading...</div>;

  // Передаём id в компонент Quiz, который сделает fetch данных сам
  return <Quiz quizId={id} />;
}
