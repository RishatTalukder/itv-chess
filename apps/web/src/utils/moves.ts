import type { GameState } from "../store/gameStore";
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
  board: GameState["board"],
  row: number,
  col: number,
  lastMove: GameState["lastMove"]
): Position[] => {
  const piece = board[row][col];

  // console.log("piece", piece);

  if (!piece) return [];

  const moveGenerator = moveGenerators[piece.type];

  return moveGenerator(board, row, col, lastMove);
};
