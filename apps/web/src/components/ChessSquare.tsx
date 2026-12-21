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
  const { board, moves, setPawnMoves } = useGameStore();
  const piece = board[rowIndex][colIndex];

  const isPossibleMove = moves.some((move) => move[0] === rowIndex && move[1] === colIndex);

  const onSquareClick = () => {
    setPawnMoves(getPosibleMoves(board, rowIndex, colIndex) || []);
  };

  return (
    <div
      key={`${rowIndex}-${colIndex}`}
      className={`relative aspect-square w-full ${(rowIndex + colIndex) % 2 === 0 ? "bg-[#EEEED2]" : "bg-[#769656]"}`}
      onClick={onSquareClick}
    >
      {isPossibleMove && <div className="absolute inset-0 bg-red-500/40 pointer-events-none" />}
      {piece && (
        <div className="relative z-10 w-full h-full flex items-center justify-center">
          {piece.type}
        </div>
      )}
    </div>
  );
}
