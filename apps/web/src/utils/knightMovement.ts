import { isWithinBounds } from "./pawnMovement";
import type { Board, Position } from "./rookMovement";

export const getKnightMoves = (board: Board, row: number, col: number): Position[] => {
  const piece = board[row][col];
  const moves:Position[] = [];
  if (!piece) return [];

  const up = row - 2;
  const down = row + 2;
  const left = col - 2;
  const right = col + 2;

  for (const i of [up, down]) {
    const offset = [-1, 1];
    for (const j of offset) {
      if (
        isWithinBounds(i, col + j) &&
        board[i][col + j]?.color !== piece.color
      ) {
        moves.push([i, col + j]);
      }
    }
  }

  for (const i of [left, right]) {
    const offset = [-1, 1];
    for (const j of offset) {
      if (
        isWithinBounds(row + j, i) &&
        board[row + j][i]?.color !== piece.color
      ) {
        moves.push([row + j, i]);
      }
    }
  }

  return moves;
};
