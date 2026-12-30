import { checkSquare, type Board, type Position } from "./rookMovement";


const getTopleft = (
  board: Board,
  row: number,
  col: number,
  color: "white" | "black",
): Position[] => {
  const moves: Position[] = [];
  for (let i = row - 1; i >= 0; i--) {
    col = col - 1;
    const { canMove, keepGoing } = checkSquare(board, i, col, color);
    if (canMove) moves.push([i, col]);
    if (!keepGoing) break;
  }
  return moves;
};

const getTopright = (
  board: Board,
  row: number,
  col: number,
  color: "white" | "black",
): Position[] => {
  const moves: Position[] = [];
  for (let i = row - 1; i >= 0; i--) {
    col = col + 1;
    const { canMove, keepGoing } = checkSquare(board, i, col, color);
    if (canMove) moves.push([i, col]);
    if (!keepGoing) break;
  }
  return moves;
};

const getBottomleft = (
  board: Board,
  row: number,
  col: number,
  color: "white" | "black",
): Position[] => {
  const moves: Position[] = [];
  for (let i = row + 1; i < 8; i++) {
    col = col - 1;
    const { canMove, keepGoing } = checkSquare(board, i, col, color);
    if (canMove) moves.push([i, col]);
    if (!keepGoing) break;
  }
  return moves;
};

const getBottomright = (
  board: Board,
  row: number,
  col: number,
  color: "white" | "black",
): Position[] => {
  const moves: Position[] = [];
  for (let i = row + 1; i < 8; i++) {
    col = col + 1;
    const { canMove, keepGoing } = checkSquare(board, i, col, color);
    if (canMove) moves.push([i, col]);
    if (!keepGoing) break;
  }
  return moves;
};

