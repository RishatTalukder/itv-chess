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
  const { board, moves, setPawnMoves} = useGameStore();
  const piece = board[rowIndex][colIndex];

  const onSquareClick = ()=>{
    setPawnMoves(getPosibleMoves(board, rowIndex, colIndex))
    console.log("moves", moves)
  }

  return (
    <div
      key={`${rowIndex}-${colIndex}`}
      className={`aspect-square w-full ${(rowIndex + colIndex) % 2 === 0 ? "bg-[#EEEED2]" : "bg-[#769656]"} ${moves.some((move) => move[0] === rowIndex && move[1] === colIndex) ? "bg-red-500" : ""}`}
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
