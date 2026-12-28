import whitePawn from './pieces/white_pawn.svg'
import blackPawn from './pieces/black_pawn.svg'
import whiterook from './pieces/white_rook.svg'
import blackRook from './pieces/black_rook.svg'

type PieceKey = | "white_pawn" | "white_rook" | "white_knight"
  | "white_bishop" | "white_queen" | "white_king"
  | "black_pawn" | "black_rook" | "black_knight"
  | "black_bishop" | "black_queen" | "black_king";


const pieces: Partial<Record<PieceKey, string>> = {
    "white_pawn": whitePawn,
    "black_pawn" : blackPawn,
    "white_rook": whiterook,
    "black_rook": blackRook,
    // "knight": null,
    // "bishop": null,
    // "rook": null,
    // "queen": null,
    // "king": null

}

export default pieces