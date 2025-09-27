import React, { useState, useEffect } from 'react';
import Board from './components/Board';
import GameStatus from './components/GameStatus';
import WinnerPopup from './components/WinnerPopup';
import './styles/App.css';

function App() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [winner, setWinner] = useState(null);
  const [isDraw, setIsDraw] = useState(false);
  const [gameHistory, setGameHistory] = useState([]);
  const [showPopup, setShowPopup] = useState(false);

  // Background color animation
  useEffect(() => {
    const colors = ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe', '#00f2fe'];
    let currentIndex = 0;

    const interval = setInterval(() => {
      document.body.style.background = `linear-gradient(135deg, ${colors[currentIndex]}, ${colors[(currentIndex + 1) % colors.length]})`;
      currentIndex = (currentIndex + 1) % colors.length;
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Check for winner after each move
  useEffect(() => {
    const newWinner = calculateWinner(squares);
    if (newWinner) {
      setWinner(newWinner);
      setTimeout(() => setShowPopup(true), 500); // Small delay for better UX
    } else if (squares.every(square => square !== null)) {
      setIsDraw(true);
      setTimeout(() => setShowPopup(true), 500);
    }
  }, [squares]);

  const calculateWinner = (squares) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ];

    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  };

  const handleClick = (index) => {
    if (squares[index] || winner || isDraw || showPopup) return;

    const newSquares = [...squares];
    newSquares[index] = isXNext ? 'X' : 'O';
    
    setSquares(newSquares);
    setIsXNext(!isXNext);
    setGameHistory([...gameHistory, { squares: [...squares], move: index }]);
  };

  const resetGame = () => {
    setSquares(Array(9).fill(null));
    setIsXNext(true);
    setWinner(null);
    setIsDraw(false);
    setGameHistory([]);
    setShowPopup(false);
  };

  const handlePlayAgain = () => {
    resetGame();
  };

  const handleClosePopup = () => {
    setShowPopup(false);
  };

  const undoMove = () => {
    if (gameHistory.length === 0 || showPopup) return;

    const previousState = gameHistory[gameHistory.length - 1];
    setSquares(previousState.squares);
    setIsXNext(!isXNext);
    setWinner(null);
    setIsDraw(false);
    setGameHistory(gameHistory.slice(0, -1));
  };

  return (
    <div className="app">
      <div className="game-container">
        <h1 className="game-title">Tic Tac Toe</h1>
        
        <GameStatus 
          winner={winner} 
          isDraw={isDraw} 
          isXNext={isXNext} 
          gameActive={!showPopup}
        />
        
        <Board 
          squares={squares} 
          onClick={handleClick} 
          winningLine={winner ? getWinningLine(squares, winner) : []}
          gameActive={!showPopup}
        />
        
        <div className="game-controls">
          <button 
            className="control-btn undo-btn" 
            onClick={undoMove} 
            disabled={gameHistory.length === 0 || showPopup}
          >
            ↶ Undo
          </button>
          <button 
            className="control-btn reset-btn" 
            onClick={resetGame}
          >
            🔄 New Game
          </button>
        </div>
        
        <div className="game-info">
          <p>Moves: {gameHistory.length}</p>
        </div>

        {showPopup && (
          <WinnerPopup
            winner={winner}
            isDraw={isDraw}
            onPlayAgain={handlePlayAgain}
            onClose={handleClosePopup}
          />
        )}
      </div>
    </div>
  );
}

const getWinningLine = (squares, winner) => {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];

  for (let line of lines) {
    const [a, b, c] = line;
    if (squares[a] === winner && squares[a] === squares[b] && squares[a] === squares[c]) {
      return line;
    }
  }
  return [];
};

export default App;