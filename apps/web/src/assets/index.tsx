import whitePawn from './pieces/white_pawn.svg'
import blackPawn from './pieces/black_pawn.svg'
import whiterook from './pieces/white_rook.svg'
import blackRook from './pieces/black_rook.svg'
import whiteKnight from './pieces/white_knight.svg'
import blackKnight from './pieces/black_knight.svg'
import whiteBishop from './pieces/white_bishop.svg'
import blackBishop from './pieces/black_bishop.svg'
import whiteQueen from './pieces/white_queen.svg'
import blackQueen from './pieces/black_queen.svg'
import whiteKing from './pieces/white_king.svg'
import blackKing from './pieces/black_king.svg'



type PieceKey = | "white_pawn" | "white_rook" | "white_knight"
  | "white_bishop" | "white_queen" | "white_king"
  | "black_pawn" | "black_rook" | "black_knight"
  | "black_bishop" | "black_queen" | "black_king";


const pieces: Partial<Record<PieceKey, string>> = {
    "white_pawn": whitePawn,
    "black_pawn" : blackPawn,
    "white_rook": whiterook,
    "black_rook": blackRook,
    "white_knight": whiteKnight,
    "black_knight": blackKnight,
    "white_bishop": whiteBishop,
    "black_bishop": blackBishop,
    "white_queen": whiteQueen,
    "black_queen": blackQueen,
    "white_king": whiteKing,
    "black_king": blackKing,
    // "bishop": null,
    // "rook": null,
    // "queen": null,
    // "king": null

}

export default pieces