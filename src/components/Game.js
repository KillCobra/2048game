import React, { useState, useEffect } from 'react';
import Board from './Board';
import Score from './Score';
import { initializeBoard, moveTiles, checkGameOver } from '../utils/gameLogic';

const Game = () => {
  const [board, setBoard] = useState(initializeBoard());
  const [score, setScore] = useState(0);
  const [highestScore, setHighestScore] = useState(() => {
    return localStorage.getItem('highestScore') || 0;
  });
  const [gameOver, setGameOver] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (gameOver) return;

      const newBoardState = moveTiles(board, event.key);
      if (newBoardState) {
        setBoard(newBoardState.board);
        setScore(score + newBoardState.score);

        if (checkGameOver(newBoardState.board)) {
          setGameOver(true);
          if (score + newBoardState.score > highestScore) {
            setHighestScore(score + newBoardState.score);
            localStorage.setItem('highestScore', score + newBoardState.score);
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [board, score, gameOver, highestScore]);

  const restartGame = () => {
    setBoard(initializeBoard());
    setScore(0);
    setGameOver(false);
  };

  return (
    <div>
      <Score score={score} highestScore={highestScore} />
      <Board board={board} />
      {gameOver && (
        <div className="game-over">
          <p>Game Over!</p>
          <button onClick={restartGame}>Restart</button>
        </div>
      )}
    </div>
  );
};

export default Game;
