import React from "react";
import useGameStore from "./store/gameStore";

const App = () => {
  // const board = [
  //   [null, null, null, null, null, null, null, null],
  //   [null, null, null, null, null, null, null, null],
  //   [null, null, null, null, null, null, null, null],
  //   [null, null, null, null, null, null, null, null],
  //   [null, null, null, null, null, null, null, null],
  //   [null, null, null, null, null, null, null, null],
  //   [null, null, null, null, null, null, null, null],
  //   [null, null, null, null, null, null, null, null],
  // ];

  const column_notations = ["a", "b", "c", "d", "e", "f", "g", "h"];
  const row_notations = ["8", "7", "6", "5", "4", "3", "2", "1"];

  const board = useGameStore((state)=>state.board);

  return (
    <div>
      <p>Hello, Please Play with the AI and help me improve the model</p>

      <div className="w-1/3">

        <div className="flex items-stretch">
          {/* Rank notations */}
          <div className="grid grid-rows-8 w-6">
            {row_notations.map((notation) => (
              <div key={notation} className="flex items-center justify-center">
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
                        ? "bg-[#EEEED2]"
                        : "bg-[#769656]"
                    }`}
                  >
                    {/* {rowIndex}-{colIndex} */}
                  </div>
                )),
              )}
            </div>
          </div>
        </div>

        {/* File notations — outside the flex container */}
        <div className="grid grid-cols-8 ml-6">
          {column_notations.map((notation) => (
            <div key={notation} className="text-center">
              {notation}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
