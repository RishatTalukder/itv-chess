import type { Board } from "../constans/initialBoard";
import type { LastMove } from "../store/gameStore";
import { getPosibleMoves } from "./moves";
import { isWithinBounds } from "./pawnMovement";
import type { Position } from "./rookMovement";

export const isKingUnderAttack = (
  board: Board,
  kingPos: Position,
  attackColor: "white" | "black",
  lastMove: LastMove,
) => {
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const attacker = board[row][col];
      if (attacker && attacker.color === attackColor) {
        const moves = getPosibleMoves(board, row, col, lastMove);

        if (
          moves.some(
            ([mRow, mCol]) => mRow === kingPos[0] && mCol === kingPos[1],
          )
        ) {
          return true;
        }
      }
    }
  }
  return false;
};

export const getKingMoves = (
  board: Board,
  row: number,
  col: number,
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
