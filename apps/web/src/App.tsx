import React from "react";

const App = () => {
  const board = [
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
  ];

  return (
    <div>
      <p>Hello, Please Play with the AI and help me improve the model</p>
      <div className="w-3/4">
        <div className="grid grid-cols-8">
          {board.map((row, rowIndex) =>
            row.map((col, colIndex) => (
              <div
                key={`${rowIndex}-${colIndex}`}
                className={`aspect-square w-full ${
                  (rowIndex + colIndex) % 2 === 0
                    ? "bg-black"
                    : "bg-white"
                }`}
              >
                {rowIndex}-{colIndex}
              </div>
            )),
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
