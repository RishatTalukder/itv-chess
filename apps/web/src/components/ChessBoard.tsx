import { ChessSquare } from "./ChessSquare";
import { BoardFileNotations, BoardRankNotations } from "./BoardNotations";
import useGameStore from "../store/gameStore";
import pieces_svg from "../assets";

const PROMOTION_PIECES = ["queen", "rook", "bishop", "knight"] as const;

const ChessBoard = () => {
  const { board, promotionSquare, promotionPiece } = useGameStore();

  return (
    <>
      <div className="flex items-stretch">
        {/* Rank notations */}
        <BoardRankNotations />

        {/* Chessboard wrapper — added `relative` here */}
        <div className="relative flex-1">
          <div className="grid grid-cols-8">
            {board.map((row, rowIndex: number) =>
              row.map((col, colIndex: number) => (
                <ChessSquare
                  key={`${rowIndex}-${colIndex}`}
                  rowIndex={rowIndex}
                  colIndex={colIndex}
                />
              )),
            )}
          </div>

          {/* Full-Board Promotion Overlay */}
          {promotionSquare && (
            <div className="absolute inset-0 z-50 bg-black/60 flex items-center justify-center">
              <div className="bg-white p-4 rounded-lg shadow-xl flex gap-3">
                {PROMOTION_PIECES.map((type) => {
                  const svg = pieces_svg[`${board[promotionSquare[0]][promotionSquare[1]]!.color}_${
                    type
                  }`];
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => promotionPiece(type)}
                      className="w-16 h-16 flex items-center justify-center bg-gray-100 hover:bg-yellow-200 rounded-md transition-colors"
                    >
                      {svg ? (
                        <img src={svg} alt={type} className="w-12 h-12" />
                      ) : (
                        <span className="capitalize font-semibold text-sm">
                          {type}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* File notations — outside the flex container */}
      <BoardFileNotations />
    </>
  );
};

export default ChessBoard;
