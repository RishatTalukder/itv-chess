import type { Board } from "../constans/initialBoard";
import type { LastMove } from "../store/gameStore";
import { getBishopMovement } from "./bishopMovement";
import { getKingMoves } from "./kingMovement";
import { getKnightMoves } from "./knightMovement";
import { getPawnMoves } from "./pawnMovement";
import { getQueenMovement } from "./queenMovement";
import { getRookMovement, type Position } from "./rookMovement";

const moveGenerators = {
  pawn: getPawnMoves,
  rook: getRookMovement,
  knight: getKnightMoves,
  bishop: getBishopMovement,
  queen: getQueenMovement,
  king: getKingMoves,
};

export const getPosibleMoves = (
  board: Board,
  row: number,
  col: number,
  lastMove: LastMove
): Position[] => {
  const piece = board[row][col];

  // console.log("piece", piece);

  if (!piece) return [];

  const moveGenerator = moveGenerators[piece.type];

  return moveGenerator(board, row, col, lastMove);
};
