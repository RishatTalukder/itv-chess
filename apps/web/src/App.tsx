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
      <div className="w-1/3">
        <div className="grid grid-cols-8">
          {board.map((row, rowIndex) =>
            row.map((col, colIndex) => (
              <div
                key={`${rowIndex}-${colIndex}`}
                className={`aspect-square w-full ${
                  (rowIndex + colIndex) % 2 === 0
                    ? "bg-white"
                    : "bg-gray-800"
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
