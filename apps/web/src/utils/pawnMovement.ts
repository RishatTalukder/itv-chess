import { type GameState } from "../store/gameStore";

export const getPawnMoves = (
  board: GameState["board"],
  row: number,
  col: number,
) => {
  const pawn = board[row]?.[col];

  
  if (!pawn || pawn.type !== "pawn") return [];

  
  const direction = pawn.color === "white" ? -1 : 1;

  
  const nextRow = row + direction;

  
  if (nextRow < 0 || nextRow > 7) return [];

  
  if (board[nextRow][col] !== null) return [];

  return [[nextRow, col]];
};
