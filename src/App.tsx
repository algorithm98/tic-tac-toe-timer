import React, { useState } from 'react';
import { useGame } from './hooks/useGame';
import Board from './components/Board';
import PlayerSetup from './components/PlayerSetup';
import ScoreBoard from './components/ScoreBoard';
import type { PlayerInfo } from './components/PlayerSetup';
import './styles/variables.css';
import './styles/App.css';

const App: React.FC = () => {
  const [players, setPlayers] = useState<{ p1: PlayerInfo; p2: PlayerInfo } | null>(null);
  
  const {
    board,
    isXNext,
    winner,
    winningLine,
    isDraw,
    moveTimeLeft,
    history,
    randomDialogue,
    handleClick,
    resetGame,
  } = useGame();

  const handleStart = (p1: PlayerInfo, p2: PlayerInfo) => {
    setPlayers({ p1, p2 });
  };

  const getCurrentPlayer = () => {
    if (!players) return null;
    const currentSymbol = isXNext ? 'X' : 'O';
    return players.p1.symbol === currentSymbol ? players.p1 : players.p2;
  };

  const getWinnerPlayer = () => {
    if (!winner || !players) return null;
    return players.p1.symbol === winner ? players.p1 : players.p2;
  };

  const getStatus = () => {
    const winnerPlayer = getWinnerPlayer();
    if (winnerPlayer) return `${winnerPlayer.name} Wins!`;
    if (isDraw) return "It's a Draw!";
    const currentPlayer = getCurrentPlayer();
    return `${currentPlayer?.name}'s Turn (${isXNext ? 'X' : 'O'})`;
  };

  const statusClass = winner ? 'winner-text' : isDraw ? 'draw-text' : '';

  if (!players) {
    return (
      <div className="container">
        <header className="header">
          <h1>Tic Tac Toe</h1>
          <p>A classic game for two players</p>
        </header>
        <PlayerSetup onStart={handleStart} />
      </div>
    );
  }

  return (
    <div className="container">
      <header className="header">
        <h1>Tic Tac Toe</h1>
        <p>A classic game for two players</p>
      </header>

      <div className="game-card">
        {winner && (
          <div className="win-dialogue pop-in">
            {randomDialogue}
          </div>
        )}
        
        <div className={`status ${statusClass}`}>
          {getStatus()}
          {winner && history[0] && (
            <div className="game-time-spent">
              Time taken: {history[0].timeTaken}s
            </div>
          )}
        </div>

        {!winner && !isDraw && (
          <div className="timer-container">
            <div className={`move-timer ${moveTimeLeft <= 5 ? 'timer-warning' : ''}`}>
              {moveTimeLeft}s
            </div>
          </div>
        )}

        <Board
          board={board}
          onClick={handleClick}
          winningLine={winningLine}
          disabled={!!winner || isDraw}
        />

        <button className="reset-btn" onClick={resetGame}>
          {winner || isDraw ? 'Play Again' : 'Reset Game'}
        </button>
      </div>

      <ScoreBoard history={history} players={players} />

      <footer className="footer">
        Built with React & CSS
      </footer>
    </div>
  );
};

export default App;
