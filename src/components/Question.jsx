import React from "react";
import AnswerOptions from "./AnswerOptions";
import AnswerExplanation from "./AnswerExplanation";

function Question({ question, selectedAnswer, onAnswerSelect }) {
  if (!question) {
    return null;
  }

  return (
    <div className="question">
      <h2 className="h4 fw-semibold mb-4">{question.text}</h2>
      <AnswerOptions
        options={question.options}
        selectedAnswer={selectedAnswer}
        correctAnswer={question.correctAnswer}
        onAnswerSelect={onAnswerSelect}
      />
      {selectedAnswer !== undefined && (
        <AnswerExplanation
          key={question.correctAnswer}
          answer={question.correctAnswer}
          question={question.text}
        />
      )}
    </div>
  );
}

export default Question;
