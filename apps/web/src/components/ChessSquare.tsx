import React from "react";
import useGameStore from "../store/gameStore";
import { getPosibleMoves } from "../utils/moves";
export function ChessSquare({
  rowIndex,
  colIndex,
}: {
  rowIndex: number;
  colIndex: number;
}) {
  const board = useGameStore((state) => state.board);
  const piece = board[rowIndex][colIndex];

  const onSquareClick = ()=>{
    console.log(getPosibleMoves(board, rowIndex, colIndex))
  }

  return (
    <div
      key={`${rowIndex}-${colIndex}`}
      className={`aspect-square w-full ${(rowIndex + colIndex) % 2 === 0 ? "bg-[#EEEED2]" : "bg-[#769656]"}`}
      onClick={onSquareClick}
    >
      {piece && (
        <div className="w-full h-full flex items-center justify-center">
          {piece.type}
        </div>
      )}
    </div>
  );
}
