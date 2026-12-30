import React from "react";
import useGameStore from "../store/gameStore";
import { getPosibleMoves } from "../utils/moves";
import pieces_svg from '../assets'

export type ChessSquareProps = {
  rowIndex: number;
  colIndex: number;
};

export function ChessSquare({ rowIndex, colIndex }: ChessSquareProps) {
  const { board, moves, selectedSquare, setSelectedSquare, movePiece, setPossibleMoves } =
    useGameStore();
  const piece = board[rowIndex][colIndex];

  const isPossibleMove = moves.some(
    (move) => move[0] === rowIndex && move[1] === colIndex,
  );

  const isSelected = selectedSquare &&
    selectedSquare[0] === rowIndex && selectedSquare[1] === colIndex;

  const onSquareClick = () => {

    if(isSelected) {
      setPossibleMoves(null, null);
      setSelectedSquare(null);
      return;
    }

    if (selectedSquare?.length === 2 && isPossibleMove){
      movePiece(selectedSquare, [rowIndex, colIndex]);
      return;
    }

    if (piece) {
      setPossibleMoves(rowIndex, colIndex)
      setSelectedSquare([rowIndex, colIndex]);
    } else {
      setPossibleMoves(rowIndex, colIndex);
      setSelectedSquare(null);
    }
  };

  return (
    <div
      key={`${rowIndex}-${colIndex}`}
      className={`relative aspect-square w-full 
        ${(rowIndex + colIndex) % 2 === 0 ? "bg-[#EEEED2]" : "bg-[#769656]"}`}
      onClick={onSquareClick}
    >
      {isSelected && (
        <div className="absolute inset-0 bg-yellow-300/50 w-full h-full rounded-full border-[5px] border-black/20" />
      )}

      {isPossibleMove && (
        <div className="absolute inset-0 flex items-center justify-center bg-red-400/50 pointer-events-none">
          {piece ? (
            <div className="w-full h-full rounded-full border-[5px] border-black/20" />
          ) : (
            <div className="w-1/3 h-1/3 rounded-full bg-black/20" />
          )}
        </div>
      )}

      {piece && (
        <div className="relative z-10 w-full h-full flex items-center justify-center">
          {pieces_svg[`${piece.color}_${piece.type}`] ? (
            <img
              src={pieces_svg[`${piece.color}_${piece.type}`] || ""}
              alt={piece.type}
              className="w-2/3 h-2/3"
            />
          ) : (
            piece.type
          )}
        </div>
      )}
    </div>
  );
}
