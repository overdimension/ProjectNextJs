import { useState } from 'react';

export default function Question({ question, onAnswer, currentQuestion, totalQuestions }) {
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);

  const handleClick = (option) => {
    if (answered) return;
    setSelected(option);
    setAnswered(true);
    setTimeout(() => {
      onAnswer(option === question.answer);
      setSelected(null);
      setAnswered(false);
    }, 800);
  };

  return (
    <div>
      <div style={{ marginBottom: '1.5rem' }}>
        <p style={{ color: '#667eea', fontWeight: 'bold', fontSize: '0.95rem' }}>
          Question {currentQuestion} of {totalQuestions}
        </p>
        <div style={{ width: '100%', height: '4px', backgroundColor: '#e0e0e0', borderRadius: '2px', overflow: 'hidden' }}>
          <div style={{ width: `${(currentQuestion / totalQuestions) * 100}%`, height: '100%', backgroundColor: '#667eea', transition: 'width 0.3s ease' }}></div>
        </div>
      </div>
      <h2>{question.question}</h2>
      <ul>
        {question.options.map((opt, index) => {
          let className = 'option-button';
          if (answered && opt === question.answer) className += ' correct';
          else if (answered && opt === selected && opt !== question.answer) className += ' wrong';

          return (
            <li key={index}>
              <button className={className} onClick={() => handleClick(opt)} disabled={answered}>
                {opt}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}