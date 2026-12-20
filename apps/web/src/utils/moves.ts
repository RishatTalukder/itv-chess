import type { GameState } from "../store/gameStore";
import { getPawnMoves } from "./pawnMovement";

const moveGenerators = {
  pawn: getPawnMoves,
  rook: () => {},
  knight: () => {},
  bishop: () => {},
  queen: () => {},
  king: () => {},
};

export const getPosiibleMoves = (
  board: GameState["board"],
  row: number,
  col: number,
) => {
  const piece = board[row][col];

  if (!piece) return [];

  const moveGenerator = moveGenerators[piece.type];

  return moveGenerator(board, row, col);
};
