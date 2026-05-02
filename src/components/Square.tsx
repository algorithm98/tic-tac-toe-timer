import React from 'react';
import '../styles/Square.css';

interface SquareProps {
  value: 'X' | 'O' | null;
  onClick: () => void;
  isWinningSquare: boolean;
  disabled: boolean;
}

const Square: React.FC<SquareProps> = ({ value, onClick, isWinningSquare, disabled }) => {
  return (
    <button
      className={`square ${isWinningSquare ? 'winning' : ''} ${value ? 'filled' : ''}`}
      onClick={onClick}
      disabled={disabled || !!value}
      aria-label={value ? `Square ${value}` : 'Empty square'}
    >
      <span className={`symbol ${value ? 'pop-in' : ''} ${value === 'X' ? 'x-symbol' : 'o-symbol'}`}>
        {value}
      </span>
    </button>
  );
};

export default Square;
