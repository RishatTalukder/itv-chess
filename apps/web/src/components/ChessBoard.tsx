
import { BoardFileNotations, BoardRankNotations } from "./BoardNotations";
import useGameStore from "../store/gameStore";

const ChessBoard = () => {
  const board = useGameStore((state) => state.board);
  return (
    <>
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
    </>
  );
};

export default ChessBoard;
