import React from 'react';
import Square from './Square';
import '../styles/Board.css';
import type { Player } from '../hooks/useGame';

interface BoardProps {
  board: Player[];
  onClick: (index: number) => void;
  winningLine: number[];
  disabled: boolean;
}

const Board: React.FC<BoardProps> = ({ board, onClick, winningLine, disabled }) => {
  return (
    <div className="board">
      {board.map((value, index) => (
        <Square
          key={index}
          value={value}
          onClick={() => onClick(index)}
          isWinningSquare={winningLine.includes(index)}
          disabled={disabled}
        />
      ))}
    </div>
  );
};

export default Board;
