import React from 'react';

const Square = ({ value, onClick, isWinning }) => {
  return (
    <button 
      className={`square ${isWinning ? 'winning' : ''} ${value ? 'filled' : ''}`}
      onClick={onClick}
    >
      <span className={`symbol ${value === 'X' ? 'x-symbol' : 'o-symbol'}`}>
        {value}
      </span>
    </button>
  );
};

export default Square;