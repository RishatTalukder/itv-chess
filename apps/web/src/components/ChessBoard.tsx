import { ChessSquare } from "@itv/chess-ui";

import { BoardFileNotations, BoardRankNotations } from "./BoardNotations";

type BoardProps = {
  board: (string | null)[][];
};

const ChessBoard = ({board}: BoardProps) => {

  return (
    <>
      <div className="flex items-stretch">
        {/* Rank notations */}
        <BoardRankNotations />

        {/* chessboard */}
        <div className="flex-1">
          <div className="grid grid-cols-8">
            {board.map((row, rowIndex: number) =>
              row.map((col, colIndex: number) => (
                <ChessSquare   rowIndex={rowIndex} colIndex={colIndex}  />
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
