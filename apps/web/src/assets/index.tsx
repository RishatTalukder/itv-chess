import pawn from './pieces/pawn.svg'
import blackPawn from './pieces/black_pawn.svg'

type PieceKey = | "white_pawn" | "white_rook" | "white_knight"
  | "white_bishop" | "white_queen" | "white_king"
  | "black_pawn" | "black_rook" | "black_knight"
  | "black_bishop" | "black_queen" | "black_king";


const pieces: Partial<Record<PieceKey, string>> = {
    "white_pawn": pawn,
    "black_pawn" : blackPawn,
    // "knight": null,
    // "bishop": null,
    // "rook": null,
    // "queen": null,
    // "king": null

}

export default pieces