import React, { useState } from 'react';
import './totito.css';

function Totito(props) {
  const { onBack } = props || {};
  const [board, setBoard] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  function handleClick(i) {
    if (board[i] || calculateWinner(board)) return;
    const next = board.slice();
    next[i] = xIsNext ? 'X' : 'O';
    setBoard(next);
    setXIsNext(!xIsNext);
  }

  function reset() {
    setBoard(Array(9).fill(null));
    setXIsNext(true);
  }

  const winner = calculateWinner(board);

  return React.createElement(
    'div',
    { className: 'totito-root' },
    React.createElement(
      'div',
      { style: { width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
      React.createElement('h2', { style: { margin: 0 } }, 'Totito'),
      React.createElement(
        'div',
        null,
        React.createElement('button', { onClick: reset, style: { marginRight: '0.5rem' } }, 'Reiniciar'),
        React.createElement('button', { onClick: onBack }, 'Menú principal')
      )
    ),
    React.createElement(
      'div',
      { className: 'board' },
      board.map((cell, idx) => React.createElement('button', { key: idx, className: 'cell', onClick: () => handleClick(idx) }, cell || '\u00A0'))
    ),
    React.createElement('div', { className: 'status' }, winner ? `Ganador: ${winner}` : `Turno: ${xIsNext ? 'X' : 'O'}`)
  );
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}

export default Totito;
