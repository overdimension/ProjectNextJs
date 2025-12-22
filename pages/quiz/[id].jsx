import { useRouter } from 'next/router';
import Quiz from '../../components/Quiz';

export default function QuizPage() {
  const router = useRouter();
  const { id } = router.query;

  // Ждём, пока id станет доступен
  if (!id) return <div>Loading...</div>;

  return <Quiz quizId={id} />;
}
