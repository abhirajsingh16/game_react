import React, { useState, useEffect } from 'react';

// Helper function to check for a winner or a draw
function calculateWinner(squares) {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6]             // diagonals
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a]; // Returns 'X' or 'O'
    }
  }
  if (!squares.includes(null)) return 'Draw';
  return null;
}

export default function Game({ onGameOver }) {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true); // You are 'X'
  const [gameState, setGameState] = useState('playing'); // 'playing', 'won', 'lost', 'draw'

  const startNewGame = () => {
    setBoard(Array(9).fill(null));
    setXIsNext(true);
    setGameState('playing');
  };

  // Handle Player's click
  const handleSquareClick = (index) => {
    // Prevent clicking if game is over, square is taken, or it's the bot's turn
    if (board[index] || gameState !== 'playing' || !xIsNext) return;

    const newBoard = [...board];
    newBoard[index] = 'X';
    setBoard(newBoard);
    setXIsNext(false);
  };

  // Game Loop and Bot Logic
  useEffect(() => {
    if (gameState !== 'playing') return;

    const result = calculateWinner(board);
    if (result) {
      if (result === 'X') {
        setGameState('won');
        onGameOver('win');
      } else if (result === 'O') {
        setGameState('lost');
        onGameOver('lose');
      } else {
        setGameState('draw');
        onGameOver('draw');
      }
      return;
    }

    // Bot's Turn
    if (!xIsNext) {
      const emptyIndices = board.map((v, i) => (v === null ? i : null)).filter((v) => v !== null);
      if (emptyIndices.length > 0) {
        const timer = setTimeout(() => {
          const randomIdx = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
          const newBoard = [...board];
          newBoard[randomIdx] = 'O';
          setBoard(newBoard);
          setXIsNext(true);
        }, 600); // 600ms delay to feel like the bot is "thinking"
        return () => clearTimeout(timer);
      }
    }
  }, [board, xIsNext, gameState, onGameOver]);

  return (
    <div className="flex flex-col items-center">
      <div className="flex justify-between items-center w-full mb-6">
        <h2 className="text-xl font-black">Tic-Tac-Toe</h2>
        <div className={`px-4 py-1 rounded-full font-bold ${xIsNext ? 'bg-blue-600' : 'bg-red-500'}`}>
          {gameState === 'playing' ? (xIsNext ? "Your Turn (X)" : "Bot's Turn (O)") : "Game Over"}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 w-64 mb-6">
        {board.map((square, index) => (
          <button
            key={index}
            onClick={() => handleSquareClick(index)}
            className={`h-20 w-20 text-4xl flex items-center justify-center rounded-xl transition-colors ${
              square === null ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-800'
            }`}
          >
            <span className={square === 'X' ? 'text-blue-400' : 'text-red-400 font-bold'}>
              {square}
            </span>
          </button>
        ))}
      </div>

      {gameState !== 'playing' && (
        <div className="text-center p-6 bg-gray-900 w-full rounded-xl border border-gray-700">
          <h3 className={`text-3xl font-black mb-4 ${
            gameState === 'won' ? 'text-green-400' : gameState === 'lost' ? 'text-red-400' : 'text-yellow-400'
          }`}>
            {gameState === 'won' ? 'YOU WIN! 🎉' : gameState === 'lost' ? 'BOT WINS 💀' : 'IT\'S A DRAW 🤝'}
          </h3>
          <button 
            onClick={startNewGame}
            className="w-full py-3 bg-white text-gray-900 font-black rounded-lg hover:bg-gray-200 transition-colors"
          >
            Play Again
          </button>
        </div>
      )}
    </div>
  );
}