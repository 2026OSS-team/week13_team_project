import React from "react";

function AnswerOptions({
  options,
  selectedAnswer,
  correctAnswer,
  onAnswerSelect,
}) {
  const answered = selectedAnswer !== undefined;

  const getClassName = (option) => {
    if (!answered) return "";
    if (option === correctAnswer) return "correct";
    if (option === selectedAnswer) return "wrong";
    return "dim";
  };

  return (
    <div className="answer-options d-grid gap-2">
      {options.map((option, index) => (
        <button
          key={index}
          type="button"
          className={`btn answer-option d-flex align-items-center gap-3 text-start ${getClassName(option)}`}
          disabled={answered}
          onClick={() => onAnswerSelect(option)}
        >
          <span className="answer-letter">{"ABCD"[index]}</span>
          <span className="flex-grow-1">{option}</span>
          {answered && option === correctAnswer && <span>✓</span>}
          {answered &&
            option === selectedAnswer &&
            option !== correctAnswer && <span>✗</span>}
        </button>
      ))}
    </div>
  );
}

export default AnswerOptions;
