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

  const column_notations = ["a", "b", "c", "d", "e", "f", "g", "h"];
  const row_notations = ["8", "7", "6", "5", "4", "3", "2", "1"];

  return (
    <div>
      <p>Hello, Please Play with the AI and help me improve the model</p>

      <div className="w-1/3">
        <div className="flex">

          {/* row notations */}
          <div className="grid grid-rows-8 w-6">
            {row_notations.map((notation, index) => (
              <div key={index} className="flex items-center justify-center">
                {notation}
              </div>
            ))}
          </div>

          {/* chessboard */}
          <div className="flex-1">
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

            {/* column notations */}
            <div className="grid grid-cols-8">
              {column_notations.map((notation, index) => (
                <div key={index} className="text-center">
                  {notation}
                </div>
              ))}
            </div>
          </div>

          {/* column notations */}
        </div>
      </div>
    </div>
  );
};

export default App;
