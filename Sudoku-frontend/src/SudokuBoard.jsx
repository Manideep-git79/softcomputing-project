function SudokuBoard({ board, onChange, readOnly }) {
  return (
    <table>
      <tbody>
        {board.map((row, r) => (
          <tr key={r}>
            {row.map((cell, c) => (
              <td key={c}>
                <input
  type="text"
  value={cell === 0 ? '' : cell} // controlled value from state
  maxLength={1}
  disabled={readOnly}
  style={{ width: 30, height: 30, textAlign: 'center' }}
  onChange={
    onChange && !readOnly
      ? (e) => {
          const val = e.target.value;
          if (val === '' || /^[1-9]$/.test(val)) {
            onChange(r, c, val === '' ? 0 : parseInt(val, 10));
          }
        }
      : undefined
  }
/>

              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default SudokuBoard;