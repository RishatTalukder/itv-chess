import { type GameState } from "../store/gameStore";

export const getPawnMoves = (
  board: GameState["board"],
  row: number,
  col: number,
) => {
  const startingRows = [6,1];
  const pawn = board[row][col];

  const direction = pawn!.color === "white" ? -1 : 1;

  const nextRow = row + direction;

  if (nextRow < 0 || nextRow > 7) return [];

  if (board[nextRow][col] !== null) return [];

  const availablePositions = [[nextRow, col]]

  if (startingRows.includes(row) && board[row + direction*2][col] === null) {
    availablePositions.push([row + direction*2, col]);
  }

  return availablePositions;
};
