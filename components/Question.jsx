// Компонент Question
// Ожидаемые пропы:
// - question: { text: string, options: [{ text: string, isCorrect: boolean }] }
// - onAnswer: function(isCorrect: boolean) — вызывается при выборе варианта
export default function Question({ question, onAnswer }) {
  if (!question) return <div>No question available</div>;

  const options = question.options || [];

  return (
    <div className="question">
      <h2 className="question-title">{question.text}</h2>
      <div className="options">
        {options.map((opt, idx) => (
          // Для простоты используем индекс как ключ; при наличии уникального id лучше использовать его
          <button
            key={idx}
            className="option-button"
            onClick={() => onAnswer(opt.isCorrect)}
          >
            {opt.text}
          </button>
        ))}
      </div>
    </div>
  );
}
