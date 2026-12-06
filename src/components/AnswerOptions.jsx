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
    return "";
  };

  return (
    <div className="answer-options">
      {options.map((option, index) => (
        <label key={index} className={getClassName(option)}>
          <input
            type="radio"
            name="answer"
            value={option}
            checked={selectedAnswer === option}
            disabled={answered}
            onChange={() => onAnswerSelect(option)}
          />
          {option}
          {answered && option === correctAnswer && " ✅"}
          {answered &&
            option === selectedAnswer &&
            option !== correctAnswer &&
            " ❌"}
        </label>
      ))}
    </div>
  );
}

export default AnswerOptions;
