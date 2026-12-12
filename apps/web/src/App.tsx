import React from 'react'

const App = () => {
  const board = [
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null]
  ]


  return (
    <div>
      <p>Hello, Please Play with the AI and help me improve the model</p>
      {board.map((row, rowIndex) => (
        <div key={rowIndex} className='grid grid-cols-8 aspect-square'>
          {row.map((col, colIndex) => (
            <div key={colIndex}>
              cell
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

export default App