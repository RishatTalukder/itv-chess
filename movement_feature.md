

# **Chess Movement Implementation Checklist**

## **1. Basic Piece Movement**

- Pawn — one square forward (basic movement). done
- Pawn — two squares forward on its first move. done
- Pawn — diagonal captures.
- Rook — horizontal and vertical movement.
- Bishop — diagonal movement.
- Knight — L-shaped movement.
- Queen — horizontal, vertical, and diagonal movement.
- King — one square in any direction.

## **2. Movement Restrictions**

- Prevent pieces from moving beyond the board boundaries.
- Prevent pieces from moving through other pieces.
- Prevent capturing your own pieces.
- Allow capturing opponent pieces.
- Stop sliding pieces (rook, bishop, queen) at the first occupied square.
- Handle occupied destination squares correctly.
- Prevent pawns from moving forward into occupied squares.

## **3. Special Pawn Rules**

- En passant capture.
- Pawn promotion.
- Promotion choices: Queen, Rook, Bishop, Knight.

## **4. Special King Rules**

- Castling kingside.
- Castling queenside.
- Prevent castling while in check.
- Prevent castling through an attacked square.
- Prevent castling into check.
- Prevent castling if the king or relevant rook has previously moved.

## **5. Check and Legal Move Validation**

- Detect whether a king is in check.
- Identify squares attacked by opponent pieces.
- Prevent moving into check.
- Prevent exposing your own king to check.
- Handle pinned pieces.
- Handle situations where a player is in check and must respond.
- Detect checkmate.
- Detect stalemate.

## **6. Game State Management**

- Track whose turn it is.
- Update the board after a valid move.
- Remove captured pieces.
- Track whether the king or rooks have moved.
- Track en passant target squares.
- Track half-move and full-move counters.
- Maintain move history.
- Implement undo/redo.

## **7. Draw Conditions**

- Threefold repetition.
- Fifty-move rule.
- Insufficient material.
- Stalemate.
- Fivefold repetition.
- Seventy-five-move rule.
- Draw by agreement (if implementing multiplayer).

## **Recommended implementation order**

I'd follow this sequence rather than jumping between features:

1. Basic movement for all six pieces.
2. Captures and collision restrictions.
3. Turn management.
4. King safety and check detection.
5. Legal move filtering.
6. Castling.
7. En passant.
8. Promotion.
9. Checkmate and stalemate.
10. Draw conditions and move history.

**Important architectural distinction:** Keep pseudo-legal move generation separate from legal move validation.
