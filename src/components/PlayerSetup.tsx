import React, { useState } from 'react';
import '../styles/PlayerSetup.css';

export interface PlayerInfo {
  name: string;
  symbol: 'X' | 'O';
}

interface PlayerSetupProps {
  onStart: (p1: PlayerInfo, p2: PlayerInfo) => void;
}

const PlayerSetup: React.FC<PlayerSetupProps> = ({ onStart }) => {
  const [p1Name, setP1Name] = useState('Player 1');
  const [p2Name, setP2Name] = useState('Player 2');
  const [p1Symbol, setP1Symbol] = useState<'X' | 'O'>('X');

  const handleStart = () => {
    const p1: PlayerInfo = { name: p1Name || 'Player 1', symbol: p1Symbol };
    const p2: PlayerInfo = { name: p2Name || 'Player 2', symbol: p1Symbol === 'X' ? 'O' : 'X' };
    onStart(p1, p2);
  };

  return (
    <div className="setup-card pop-in">
      <h2>Game Setup</h2>
      <div className="input-group">
        <label>Player 1 Name</label>
        <input 
          type="text" 
          value={p1Name} 
          onChange={(e) => setP1Name(e.target.value)} 
          placeholder="Enter name"
        />
        <div className="symbol-toggle">
          <span>Plays as:</span>
          <button 
            className={`toggle-btn ${p1Symbol === 'X' ? 'active x' : ''}`}
            onClick={() => setP1Symbol('X')}
          >X</button>
          <button 
            className={`toggle-btn ${p1Symbol === 'O' ? 'active o' : ''}`}
            onClick={() => setP1Symbol('O')}
          >O</button>
        </div>
      </div>

      <div className="input-group">
        <label>Player 2 Name</label>
        <input 
          type="text" 
          value={p2Name} 
          onChange={(e) => setP2Name(e.target.value)} 
          placeholder="Enter name"
        />
        <div className="symbol-info">
          Plays as: <span className={p1Symbol === 'X' ? 'o-text' : 'x-text'}>
            {p1Symbol === 'X' ? 'O' : 'X'}
          </span>
        </div>
      </div>

      <button className="start-btn" onClick={handleStart}>
        Start Battle
      </button>
    </div>
  );
};

export default PlayerSetup;
