import React from 'react';

const Score = ({ score, highestScore }) => {
  return (
    <div className="score-container">
      <div className="score">
        <p>Score: {score}</p>
      </div>
      <div className="highest-score">
        <p>Highest Score: {highestScore}</p>
      </div>
    </div>
  );
};

export default Score;
