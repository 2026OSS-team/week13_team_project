import React from "react";

function ScoreDisplay({ score, total, bestScore, isNewBest }) {
  return (
    <div className="score-display">
      <h2>Quiz Completed!</h2>
      <p>
        Your score: {score} out of {total}
      </p>
      <p>Percentage: {((score / total) * 100).toFixed(2)}%</p>

      {isNewBest && <p className="new-best">🎉 New high score!</p>}

      {bestScore && (
        <p>
          Best score: {bestScore.score} / {bestScore.total} ({bestScore.percent}
          %)
        </p>
      )}
    </div>
  );
}

export default ScoreDisplay;
