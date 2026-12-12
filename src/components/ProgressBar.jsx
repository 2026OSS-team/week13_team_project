import React from 'react';

function ProgressBar({ current, total }) {
  const percentage = (current / total) * 100;

  return (
    <div className="progress mb-4" style={{ height: '8px' }} aria-label="Quiz progress">
      <div className="progress-bar" style={{ width: `${percentage}%` }}></div>
    </div>
  );
}

export default ProgressBar;