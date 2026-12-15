import React from "react";
import useGameStore from "./store/gameStore";
import { BoardFileNotations, BoardRankNotations } from "./components/BoardNotations";

const App = () => {

  const board = useGameStore((state)=>state.board);

  return (
    <div>
      <p>Hello, Please Play with the AI and help me improve the model</p>

      <div className="w-1/3">

        <div className="flex items-stretch">
          {/* Rank notations */}
          <BoardRankNotations />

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
        <BoardFileNotations />
      </div>
    </div>
  );
};

export default App;
