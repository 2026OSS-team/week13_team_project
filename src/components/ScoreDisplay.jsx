import React from "react";

function ScoreDisplay({ score, total, skipped, bestScore, isNewBest }) {
  const percent = Math.round((score / total) * 100);
  const wrong = total - score - skipped;

  return (
    <div className="score-display card p-4 mb-4">
      <div className="row align-items-center g-4">
        <div className="col-auto text-center">
          <div className="score-big">
            {score}
            <span className="fs-3 text-secondary">/{total}</span>
          </div>
          <div className="text-secondary">correct</div>
        </div>

        <div className="col">
          <div className="d-flex justify-content-between align-items-baseline mb-2">
            <h2 className="h4 fw-semibold mb-0">Quiz Completed!</h2>
            <span className="h4 fw-semibold text-primary mb-0">{percent}%</span>
          </div>
          <div className="progress mb-3" style={{ height: "10px" }}>
            <div className="progress-bar" style={{ width: `${percent}%` }}></div>
          </div>
          <div className="row g-2">
            <div className="col">
              <div className="count-box bg-success-subtle text-success-emphasis">
                <b>{score}</b> Right
              </div>
            </div>
            <div className="col">
              <div className="count-box bg-danger-subtle text-danger-emphasis">
                <b>{wrong}</b> Wrong
              </div>
            </div>
            <div className="col">
              <div className="count-box bg-secondary-subtle text-secondary-emphasis">
                <b>{skipped}</b> Skipped
              </div>
            </div>
          </div>
        </div>
      </div>

      {isNewBest && (
        <p className="text-success fw-semibold mt-3 mb-0">🎉 New high score!</p>
      )}
      {bestScore && (
        <p className="text-secondary mt-2 mb-0">
          Best for these settings: {bestScore.score} / {bestScore.total} ({bestScore.percent}%)
        </p>
      )}
    </div>
  );
}

export default ScoreDisplay;
