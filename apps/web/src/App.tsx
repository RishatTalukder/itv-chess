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
      <div className='w-3/4'>
        <div className='grid grid-cols-8'>
          {board.map((row, rowIndex) => (
              row.map((col, colIndex) => (
                <div key={colIndex} className='aspect-square w-full'>
                  cell
                </div>
              ))
              
            ))}
        </div>
      </div>
    </div>
  )
}

export default App