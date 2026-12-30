import { isWithinBounds } from "./pawnMovement";
import type { Board, Position } from "./rookMovement";

export const getKingMoves = (
  board: Board,
  row: number,
  col: number
): Position[] => {
  const piece = board[row][col];
  if (!piece) return [];

  const moves: Position[] = [];
  const offsets = [-1, 0, 1];

  for (const rowOffset of offsets) {
    for (const colOffset of offsets) {
      // Skip the king's current square
      if (rowOffset === 0 && colOffset === 0) continue;

      const targetRow = row + rowOffset;
      const targetCol = col + colOffset;

      if (
        isWithinBounds(targetRow, targetCol) &&
        board[targetRow][targetCol]?.color !== piece.color
      ) {
        moves.push([targetRow, targetCol]);
      }
    }
  }

  return moves;
};
