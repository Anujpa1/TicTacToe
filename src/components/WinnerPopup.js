import React, { useEffect } from 'react';
import Confetti from 'react-confetti';

const WinnerPopup = ({ winner, isDraw, onPlayAgain, onClose }) => {
  useEffect(() => {
    // Prevent background scrolling when popup is open
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const getWinnerMessage = () => {
    if (isDraw) {
      return {
        title: "It's a Draw!",
        message: "Great minds think alike!",
        emoji: "🤝",
        color: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
      };
    }
    
    const messages = {
      X: {
        title: "Player X Win!",
        message: "Brilliant strategy!",
        emoji: "🎯",
        color: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
      },
      O: {
        title: "Player O Win!",
        message: "Outstanding victory!",
        emoji: "🏆",
        color: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
      }
    };
    
    return messages[winner];
  };

  const message = getWinnerMessage();

  return (
    <>
      <Confetti
        width={window.innerWidth}
        height={window.innerHeight}
        recycle={false}
        numberOfPieces={200}
        gravity={0.3}
      />
      
      <div className="popup-overlay" onClick={onClose}>
        <div className="winner-popup" onClick={(e) => e.stopPropagation()}>
          <button className="close-btn" onClick={onClose}>×</button>
          
          <div className="popup-content">
            <div className="trophy-icon">{message.emoji}</div>
            
            <h2 
              className="popup-title"
              style={{ background: message.color, WebkitBackgroundClip: 'text', color: 'transparent' }}
            >
              {message.title}
            </h2>
            
            <p className="popup-message">{message.message}</p>
            
            <div className="celebration-animation">
              <span>🎉</span>
              <span>⭐</span>
              <span>✨</span>
            </div>
            
            <div className="popup-buttons">
              <button 
                className="popup-btn play-again-btn"
                onClick={onPlayAgain}
                autoFocus
              >
                🎮 Play Again
              </button>
              <button 
                className="popup-btn close-popup-btn"
                onClick={onClose}
              >
                ✕ Close
              </button>
            </div>
            
            {/* <div className="stats">
              <p>Game completed successfully!</p>
            </div> */}
          </div>
        </div>
      </div>
    </>
  );
};

export default WinnerPopup;