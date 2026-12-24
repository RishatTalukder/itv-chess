import { type GameState } from "../store/gameStore";

export const isWithinBounds = (row: number, col: number) => {
  return row >= 0 && row <= 7 && col >= 0 && col <= 7;
};

const getSingleStepMove = (
  board: GameState["board"],
  row: number,
  col: number,
  direction: number,
) => {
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
) =>{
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
}

export const getPawnMoves = (
  board: GameState["board"],
  row: number,
  col: number,
) => {
  // const startingRows = [6,1];
  const pawn = board[row][col];

  const direction = pawn!.color === "white" ? -1 : 1;

  const moves = [];

  const singleStepMove = getSingleStepMove(board, row, col, direction);

  if (singleStepMove) {
    moves.push(singleStepMove);

    const doubleStepMove = getDoubleStepMove(board, row, col, pawn!.color, direction);

    if (doubleStepMove) {
      moves.push(doubleStepMove);
    }
  }

  return moves;
};
