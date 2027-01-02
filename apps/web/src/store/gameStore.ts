import { create } from "zustand";
import { getPosibleMoves } from "../utils/moves";
import type { Position } from "../utils/rookMovement";

export type GameState = {
  board: (piece | null)[][];
  moves: Position[];
  // setMoves: (moves: Position[]) => void;
  selectedSquare: Position | null;
  lastMove: LastMove;
  promotionSquare: Position | null;
  isChecked: boolean;
  kingPosition: {
    black : Position;
    white : Position;
  }
  promotionPiece: (newType: "queen" | "rook" | "bishop" | "knight") => void;
  setSelectedSquare: (selectedSquare: Position | null) => void;
  movePiece: (from: Position, to: Position) => void;
  setPossibleMoves: (row: number | null, col: number | null) => void;
};

export type LastMove = {
  from: Position;
  to: Position;
  piece: piece;
} | null;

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
  lastMove: null,
  selectedSquare: null,
  moves: [],
  promotionSquare: null,
  isChecked: false,
  kingPosition: {
    black: [0, 4],
    white: [7, 4],
  },


  promotionPiece: (newType) => {
    set((state) => {
      if (!state.promotionSquare) return state;

      const [row, col] = state.promotionSquare;
      const board = state.board.map((row) => [...row]);
      const currentPawn = board[row][col];

      if (!currentPawn) return state;

      const promotionPiece: piece = {
        type: newType,
        color: currentPawn.color,
      };

      board[row][col] = promotionPiece;


      const updatedLastMove = {
        ...state.lastMove!,
        piece: board[row][col]!
      }

      const nextPossibleMoves = getPosibleMoves(
        state.board,
        row,
        col,
        state.lastMove
      )

      const isChecked = nextPossibleMoves.some(([moveRow, moveCol]) => {
        const target = state.board[moveRow][moveCol]
        return target?.type === "king" && target.color !== promotionPiece.color
      })

      return {
        board,
        lastMove: updatedLastMove,
        isChecked,
        promotionSquare: null,
      };
    });
  },
  movePiece: (from, to) => {
    set((state) => {
      const board = state.board.map((row) => [...row]);
      const [fromRow, fromCol] = from;
      const [toRow, toCol] = to;

      const movingPiece = board[fromRow][fromCol];

      if (
        movingPiece?.type === "pawn" &&
        fromCol !== toCol &&
        board[toRow][toCol] === null
      ) {
        board[fromRow][toCol] = null;
      }

      board[toRow][toCol] = movingPiece;
      board[fromRow][fromCol] = null;

      // checking if it a promotion square

      const isPromotion =
        movingPiece?.type === "pawn" && (toRow === 0 || toRow === 7);

      const newLastMove: LastMove = {
        from,
        to,
        piece: movingPiece!,
      };

      const nextPossibleMoves = getPosibleMoves(
        board,
        toRow,
        toCol,
        newLastMove
      )

      const isChecked = nextPossibleMoves.some(([mRow, mCol]) => {
        const target = board[mRow][mCol];
        return target?.type === "king" && target.color !== movingPiece?.color;
      });


      return {
        board: board,
        moves: [],
        selectedSquare: null,
        isChecked: isPromotion ? false : isChecked,
        promotionSquare: isPromotion ? to : null,
        lastMove: {
          from: from,
          to: to,
          piece: movingPiece!,
        },
      };
    });
  },

  setSelectedSquare: (selectedSquare) =>
    set((state) => ({ ...state, selectedSquare })),
  // setMoves: (moves) => set((state) => ({ ...state, moves })),
  setPossibleMoves: (row, col) =>
    set((state) => {
      if (row === null || col === null) return { ...state, moves: [] };

      const possibleMoves = getPosibleMoves(
        state.board,
        row,
        col,
        state.lastMove,
      );
      // logic for setting possible moves
      return { ...state, moves: possibleMoves || [] };
    }),
}));

export default useGameStore;
