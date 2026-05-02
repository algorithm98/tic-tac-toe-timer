import { useState, useMemo, useEffect, useRef, useCallback } from 'react';

export type Player = 'X' | 'O' | null;

export interface GameHistory {
  winner: Player | 'Draw';
  timeTaken: number; // in seconds
  timestamp: number;
}

const WINNING_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // Cols
  [0, 4, 8], [2, 4, 6]             // Diagonals
];

const WIN_DIALOGUES = [
  "Phenomenal performance!",
  "Absolutely legendary!",
  "Victory is yours!",
  "Unstoppable force!",
  "Master of the grid!",
  "What a move!",
  "Pure genius!",
];

const checkWinner = (squares: Player[]) => {
  for (let i = 0; i < WINNING_LINES.length; i++) {
    const [a, b, c] = WINNING_LINES[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: [a, b, c] };
    }
  }
  return null;
};

export const useGame = () => {
  const [board, setBoard] = useState<Player[]>(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState<boolean>(true);
  const [gameStartTime, setGameStartTime] = useState<number | null>(null);
  const [moveTimeLeft, setMoveTimeLeft] = useState<number>(15);
  const [timeoutWinner, setTimeoutWinner] = useState<Player>(null);
  const [history, setHistory] = useState<GameHistory[]>([]);
  const [randomDialogue, setRandomDialogue] = useState<string>("");
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const result = useMemo(() => {
    if (timeoutWinner) return { winner: timeoutWinner, line: [] };
    return checkWinner(board);
  }, [board, timeoutWinner]);

  const winner = result?.winner ?? null;
  const winningLine = result?.line ?? [];
  const isDraw = !winner && board.every(square => square !== null);
  const isGameOver = !!winner || isDraw;

  const recordGameEnd = useCallback((gameWinner: Player | 'Draw', startTime: number | null) => {
    if (startTime) {
      const timeTaken = Math.floor((Date.now() - startTime) / 1000);
      setHistory(prev => [{
        winner: gameWinner,
        timeTaken,
        timestamp: Date.now()
      }, ...prev]);

      if (gameWinner !== 'Draw') {
        setRandomDialogue(WIN_DIALOGUES[Math.floor(Math.random() * WIN_DIALOGUES.length)]);
      }
    }
  }, []);

  // Move timer countdown logic
  useEffect(() => {
    if (isGameOver) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    if (timerRef.current) clearInterval(timerRef.current);

    timerRef.current = setInterval(() => {
      setMoveTimeLeft(prev => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          const tw = isXNext ? 'O' : 'X';
          setTimeoutWinner(tw);
          recordGameEnd(tw, gameStartTime);
          setGameStartTime(null);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isXNext, isGameOver, gameStartTime, recordGameEnd]);

  const handleClick = (index: number) => {
    if (board[index] || isGameOver) return;

    let currentStartTime = gameStartTime;
    // Start game timer on first move
    if (!gameStartTime && board.every(s => s === null)) {
      currentStartTime = Date.now();
      setGameStartTime(currentStartTime);
    }

    const newBoard = [...board];
    newBoard[index] = isXNext ? 'X' : 'O';
    setBoard(newBoard);

    const moveResult = checkWinner(newBoard);
    const moveWinner = moveResult?.winner ?? null;
    const moveIsDraw = !moveWinner && newBoard.every(square => square !== null);

    if (moveWinner || moveIsDraw) {
      recordGameEnd(moveWinner || 'Draw', currentStartTime);
      setGameStartTime(null);
    } else {
      setIsXNext(!isXNext);
      setMoveTimeLeft(15);
    }
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setMoveTimeLeft(15);
    setTimeoutWinner(null);
    setGameStartTime(null);
    setRandomDialogue("");
  };

  return {
    board,
    isXNext,
    winner,
    winningLine,
    isDraw,
    moveTimeLeft,
    history,
    randomDialogue,
    handleClick,
    resetGame
  };
};
