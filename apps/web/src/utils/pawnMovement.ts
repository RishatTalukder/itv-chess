import { type GameState } from "../store/gameStore";
import type { Position } from "./rookMovement";

export const isWithinBounds = (row: number, col: number) => {
  return row >= 0 && row <= 7 && col >= 0 && col <= 7;
};

const getEnPassantMove = (
  board: GameState["board"],
  row: number,
  col: number,
  color: "white" | "black",
  direction: number,
  lastMove: GameState["lastMove"],
): Position | null => {
  if (!lastMove) return null;

  const { from, to, piece } = lastMove;

  if (piece.type !== "pawn" || piece.color === color) return null;

  const movedTwoSteps = Math.abs(from[0] - to[0]) === 2;

  if (!movedTwoSteps) return null;

  const isAdjecent = to[0] === row && Math.abs(to[1] - col) === 1;

  if (!isAdjecent) return null;

  const targetRow = row + direction;

  const targetCol = to[1];

  return isWithinBounds(targetRow, targetCol) &&
    board[targetRow][targetCol] === null
    ? [targetRow, targetCol]
    : null;
};

const getSingleStepMove = (
  board: GameState["board"],
  row: number,
  col: number,
  direction: number,
): Position | null => {
  const nextRow = row + direction;

  if (isWithinBounds(nextRow, col) && board[nextRow][col] === null) {
    return [nextRow, col];
  }

  return null;
};

const getDoubleStepMove = (
  board: GameState["board"],
  row: number,
  col: number,
  color: "white" | "black",
  direction: number,
): Position | null => {
  const startingRow = color === "white" ? 6 : 1;

  const nextRow = row + direction * 2;

  if (
    row === startingRow &&
    isWithinBounds(nextRow, col) &&
    board[nextRow][col] === null
  ) {
    return [nextRow, col];
  }
  return null;
};

const getDiagonalMove = (
  board: GameState["board"],
  row: number,
  col: number,
  direction: number,
  color: "white" | "black",
) => {
  const colOffset = [-1, 1];
  const captures: [number, number][] = [];
  const nextRow = row + direction;

  for (const offset of colOffset) {
    const target = col + offset;

    if (!isWithinBounds(nextRow, target)) continue;

    const targetPiece = board[nextRow][target];

    if (targetPiece && targetPiece.color !== color) {
      captures.push([nextRow, target]);
    }
  }

  return captures;
};

export const getPawnMoves = (
  board: GameState["board"],
  row: number,
  col: number,
  lastMove: GameState["lastMove"],
): Position[] => {
  // const startingRows = [6,1];
  const pawn = board[row][col];

  const direction = pawn!.color === "white" ? -1 : 1;

  const moves: Position[] = [];

  const singleStepMove = getSingleStepMove(board, row, col, direction);

  if (singleStepMove) {
    moves.push(singleStepMove);

    const doubleStepMove = getDoubleStepMove(
      board,
      row,
      col,
      pawn!.color,
      direction,
    );

    if (doubleStepMove) {
      moves.push(doubleStepMove);
    }
  }

  const diagonalMoves = getDiagonalMove(
    board,
    row,
    col,
    direction,
    pawn!.color,
  );

  moves.push(...diagonalMoves);

  const enPassantMove = getEnPassantMove(
    board,
    row,
    col,
    pawn!.color,
    direction,
    lastMove,
  )

  if(enPassantMove) {
    moves.push(enPassantMove)
  }


  return moves;
};
