import { ChessSquare } from './ChessSquare';

import { BoardFileNotations, BoardRankNotations } from "./BoardNotations";
import useGameStore from '../store/gameStore';

// type BoardProps = {
//   board: (string | null)[][];
// };

const ChessBoard = () => {

  const board = useGameStore((state)=> state.board)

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
                <ChessSquare key={`${rowIndex}-${colIndex}`}  rowIndex={rowIndex} colIndex={colIndex}  />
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
