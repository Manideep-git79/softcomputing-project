import React, { useState } from 'react';
import SudokuBoard from './SudokuBoard';

function App() {
  
  const [board, setBoard] = useState(Array(9).fill().map(() => Array(9).fill(0)));
  const [solution, setSolution] = useState(null);

  const handleChange = (row, col, value) => {

    const val = value === '' ? 0 : Number(value);
    if (val >= 0 && val <= 9) {
      const newBoard = board.map(r => [...r]);
      newBoard[row][col] = val;
      setBoard(newBoard);
    }
  };

  const handleSolve = () => {
    setSolution(board);
  };

  return (
    <div>
      <h1>Sudoku Solver</h1>
      <SudokuBoard board={board} onChange={handleChange} readOnly={false} />
      <button onClick={handleSolve}>Solve</button>
      {solution && (
        <div>
          <h2>Solution:</h2>
          <SudokuBoard board={solution} readOnly={true} />
        </div>
      )}
    </div>
  );
}

export default App;
