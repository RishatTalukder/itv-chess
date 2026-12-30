import { getDiagonalMoves } from "./bishopMovement";
import { getOrthogonalMoves, type Board } from "./rookMovement";

export const getQueenMovement = (
  board: Board,
  row: number,
  col: number,
) => {
    const piece = board[row][col];
    if (!piece) return [];

    return [
        ...getDiagonalMoves(board, row, col, piece.color),
        ...getOrthogonalMoves(board, row, col, piece.color),
    ]
}