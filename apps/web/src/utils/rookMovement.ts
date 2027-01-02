import type { Board } from "../constans/initialBoard";
import type { GameState } from "../store/gameStore";
import { isWithinBounds } from "./pawnMovement";


export type Position = [number, number];

export const checkSquare = (
  board: Board,
  row: number,
  col: number,
  pieceColor: "white" | "black",
): { canMove: boolean; keepGoing: boolean } => {

  if (!isWithinBounds(row, col)) {
    return { canMove: false, keepGoing: false };
  }

  const target = board[row][col];

  if (target === null) {
    return { canMove: true, keepGoing: true };
  }

  if (target.color !== pieceColor) {
    return { canMove: true, keepGoing: false }; // Capture, then stop
  }

  return { canMove: false, keepGoing: false }; // Blocked by friendly piece
};

const getUpMoves = (
  board: Board,
  row: number,
  col: number,
  color: "white" | "black",
): Position[] => {
  const moves: Position[] = [];
  for (let i = row - 1; i >= 0; i--) {
    const { canMove, keepGoing } = checkSquare(board, i, col, color);
    if (canMove) moves.push([i, col]);
    if (!keepGoing) break;
  }
  return moves;
};

const getDownMoves = (
  board: Board,
  row: number,
  col: number,
  color: "white" | "black",
): Position[] => {
  const moves: Position[] = [];
  for (let i = row + 1; i < 8; i++) {
    const { canMove, keepGoing } = checkSquare(board, i, col, color);
    if (canMove) moves.push([i, col]);
    if (!keepGoing) break;
  }
  return moves;
};

const getLeftMoves = (
  board: Board,
  row: number,
  col: number,
  color: "white" | "black",
): Position[] => {
  const moves: Position[] = [];
  for (let i = col - 1; i >= 0; i--) {
    const { canMove, keepGoing } = checkSquare(board, row, i, color);
    if (canMove) moves.push([row, i]);
    if (!keepGoing) break;
  }
  return moves;
};

const getRightMoves = (
  board: Board,
  row: number,
  col: number,
  color: "white" | "black",
): Position[] => {
  const moves: Position[] = [];
  for (let i = col + 1; i < 8; i++) {
    const { canMove, keepGoing } = checkSquare(board, row, i, color);
    if (canMove) moves.push([row, i]);
    if (!keepGoing) break;
  }
  return moves;
};

// Reusable by both Rook and Queen
export const getOrthogonalMoves = (
  board: Board,
  row: number,
  col: number,
  color: "white" | "black",
): Position[] => {
  return [
    ...getUpMoves(board, row, col, color),
    ...getDownMoves(board, row, col, color),
    ...getLeftMoves(board, row, col, color),
    ...getRightMoves(board, row, col, color),
  ];
};

export const getRookMovement = (
  board: Board,
  row: number,
  col: number,
): Position[] => {
  const piece = board[row][col];
  if (!piece) return [];

  return getOrthogonalMoves(board, row, col, piece.color);
};
