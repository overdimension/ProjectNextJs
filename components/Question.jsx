export default function Question({ question, onAnswer }) {
  if (!question) return <div>No question available</div>;

  const options = question.options || [];

  return (
    <div>
      <h2>{question.text}</h2>
      {options.map((opt, idx) => (
        <button key={idx} onClick={() => onAnswer(opt.isCorrect)}>
          {opt.text}
        </button>
      ))}
    </div>
  );
}
