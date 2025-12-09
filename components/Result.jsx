export default function Result({ score, total, onRestart }) {
  const percentage = Math.round((score / total) * 100);
  let resultMessage = '';
  let emoji = '';

  if (percentage === 100) {
    resultMessage = 'Perfect! You are a master! 🌟';
    emoji = '🏆';
  } else if (percentage >= 80) {
    resultMessage = 'Excellent work! Well done!';
    emoji = '⭐';
  } else if (percentage >= 60) {
    resultMessage = 'Good job! Keep practicing!';
    emoji = '👍';
  } else {
    resultMessage = 'Nice try! Keep learning!';
    emoji = '📚';
  }

  return (
    <div style={{ textAlign: 'center', marginTop: '1rem' }}>
      <h2>{emoji} Quiz Completed!</h2>
      <div style={{ fontSize: '3rem', margin: '1rem 0' }}>{percentage}%</div>
      <p style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>
        Your Score: <strong>{score} / {total}</strong>
      </p>
      <p style={{ fontSize: '1.1rem', color: '#667eea', marginBottom: '2rem' }}>
        {resultMessage}
      </p>
      <button onClick={onRestart} style={{ marginTop: '1rem' }}>
        Restart Quiz
      </button>
    </div>
  );
}