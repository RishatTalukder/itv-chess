import type { GameState } from "../store/gameStore";
import { isWithinBounds } from "./pawnMovement";

export const getRookMovement = (
    board: GameState["board"], 
    row: number, 
    col: number, 
    lastmove: GameState["lastMove"]
) => {
    const piece = board[row][col]!;
    const moves = [];

    // going up
    for (let i = row - 1; i >= 0; i--) {
        if (board[i][col] === null) {
            moves.push([i, col]);
        } else if (board[i][col]?.color !== piece.color) {
            moves.push([i, col]);
            break;
        } else {
            break;
        }
    }

    // going down
    for (let i = row + 1; i < 8; i++) {
        if (board[i][col] === null) {
            moves.push([i, col]);
        } else if (board[i][col]?.color !== piece.color) {
            moves.push([i, col]);
            break;
        } else {
            break;
        }
    }

    // going left
    for (let i = col - 1; i >= 0; i--) {
        if (board[row][i] === null) {
            moves.push([row, i]);
        } else if (board[row][i]?.color !== piece.color) {
            moves.push([row, i]);
            break;
        } else {
            break;
        }
    }

    // going right
    for (let i = col + 1; i < 8; i++) {
        if (board[row][i] === null) {
            moves.push([row, i]);
        } else if (board[row][i]?.color !== piece.color) {
            moves.push([row, i]);
            break;
        } else {
            break;
        }
    }

    return moves.filter((move) => isWithinBounds(move[0], move[1]));
}