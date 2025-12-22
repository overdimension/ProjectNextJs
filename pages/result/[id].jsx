import { useRouter } from 'next/router';
import Result from '../../components/Result';

export default function ResultPage() {
  const router = useRouter();
  const { id, score } = router.query;

  // Ждём, пока параметры запроса будут доступны (при первой загрузке они могут отсутствовать)
  if (!id || score === undefined) return <div>Loading...</div>;

  // Приводим score к числу и передаём в компонент Result
  return <Result quizId={id} score={Number(score)} />;
}
