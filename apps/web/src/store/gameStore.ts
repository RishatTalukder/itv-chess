import { create } from "zustand";
import { getPosibleMoves } from "../utils/moves";

export type GameState = {
  board: (piece | null)[][];
  moves: number[][];
  setMoves: (moves: number[][]) => void;
  selectedSquare: number[];
  setSelectedSquare: (selectedSquare: number[]) => void;
  movePiece: (from: number[], to: number[]) => void;
  setPossibleMoves: (row: number | null, col: number | null) => void;
};

export type piece = {
  type: "pawn" | "rook" | "knight" | "bishop" | "queen" | "king";
  color: "white" | "black";
};

const useGameStore = create<GameState>((set) => ({
  board: [
    [
      { type: "rook", color: "black" },
      { type: "knight", color: "black" },
      { type: "bishop", color: "black" },
      { type: "queen", color: "black" },
      { type: "king", color: "black" },
      { type: "bishop", color: "black" },
      { type: "knight", color: "black" },
      { type: "rook", color: "black" },
    ],
    [
      { type: "pawn", color: "black" },
      { type: "pawn", color: "black" },
      { type: "pawn", color: "black" },
      { type: "pawn", color: "black" },
      { type: "pawn", color: "black" },
      { type: "pawn", color: "black" },
      { type: "pawn", color: "black" },
      { type: "pawn", color: "black" },
    ],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    [
      { type: "pawn", color: "white" },
      { type: "pawn", color: "white" },
      { type: "pawn", color: "white" },
      { type: "pawn", color: "white" },
      { type: "pawn", color: "white" },
      { type: "pawn", color: "white" },
      { type: "pawn", color: "white" },
      { type: "pawn", color: "white" },
    ],
    [
      { type: "rook", color: "white" },
      { type: "knight", color: "white" },
      { type: "bishop", color: "white" },
      { type: "queen", color: "white" },
      { type: "king", color: "white" },
      { type: "bishop", color: "white" },
      { type: "knight", color: "white" },
      { type: "rook", color: "white" },
    ],
  ],
  movePiece: (from, to) => {
    set((state) => {
      const board = state.board.map((row) => [...row]);
      const [fromRow, fromCol] = from;
      const [toRow, toCol] = to;
      board[toRow][toCol] = board[fromRow][fromCol];
      board[fromRow][fromCol] = null;

      return {
        board: board,
        moves: [],
        selectedSquare: [],
      };
    });
  },
  selectedSquare: [],
  setSelectedSquare: (selectedSquare) =>
    set((state) => ({ ...state, selectedSquare })),
  moves: [],
  setMoves: (moves) => set((state) => ({ ...state, moves })),
  setPossibleMoves: (row, col) =>
    set((state) => {
      if (row === null || col === null) return { ...state, moves: [] };

      const possibleMoves = getPosibleMoves(state.board, row, col);
      // logic for setting possible moves
      return { ...state, moves: possibleMoves || [] };
    }),
}));

export default useGameStore;
