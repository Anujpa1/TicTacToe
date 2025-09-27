import React from 'react';

const GameStatus = ({ winner, isDraw, isXNext, gameActive }) => {
  if (!gameActive) {
    return (
      <div className="game-status paused">
        <h2>Game Complete! 🎉</h2>
      </div>
    );
  }

  if (winner) {
    return (
      <div className="game-status winner">
        <h2>🎉 Player {winner} Wins! 🎉</h2>
      </div>
    );
  }

  if (isDraw) {
    return (
      <div className="game-status draw">
        <h2>🤝 It's a Draw! 🤝</h2>
      </div>
    );
  }

  return (
    <div className="game-status next-player">
      <h2>Next Player: <span className={isXNext ? 'x-turn' : 'o-turn'}>{isXNext ? 'X' : 'O'}</span></h2>
    </div>
  );
};

export default GameStatus;