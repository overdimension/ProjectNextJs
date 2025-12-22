import { useRouter } from 'next/router';
import Result from '../../components/Result';

export default function ResultPage() {
  const router = useRouter();
  const { id, score } = router.query;

  // Ждём, пока id и score станут доступны
  if (!id || score === undefined) return <div>Loading...</div>;

  return <Result quizId={id} score={Number(score)} />;
}
