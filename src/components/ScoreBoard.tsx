import React from 'react';
import type { GameHistory, Player } from '../hooks/useGame';
import type { PlayerInfo } from './PlayerSetup';
import '../styles/ScoreBoard.css';

interface ScoreBoardProps {
  history: GameHistory[];
  players: { p1: PlayerInfo; p2: PlayerInfo };
}

const ScoreBoard: React.FC<ScoreBoardProps> = ({ history, players }) => {
  const getPlayerName = (symbol: Player | 'Draw') => {
    if (symbol === 'Draw') return 'Draw';
    return players.p1.symbol === symbol ? players.p1.name : players.p2.name;
  };

  if (history.length === 0) return null;

  return (
    <div className="scoreboard">
      <h3>Game History</h3>
      <div className="history-list">
        {history.map((game, index) => (
          <div key={game.timestamp} className="history-item pop-in" style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="game-result">
              <span className="winner-name">{getPlayerName(game.winner)}</span>
              {game.winner !== 'Draw' && <span className="won-text"> won!</span>}
            </div>
            <div className="game-time">
              Time: {game.timeTaken}s
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ScoreBoard;
