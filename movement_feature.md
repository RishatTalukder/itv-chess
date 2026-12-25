# **Chess Movement Implementation Checklist**

## **1. Pawn**

- [x] Move one square forward.
- [x] Move two squares forward on its first move.
- [x] Cannot move forward if the destination is occupied.
- [x] Capture diagonally.
- [x] Cannot capture diagonally if the destination is empty (except en passant).
- [x] Cannot capture its own pieces.
- [x] Cannot move outside the board.
- [ ] En passant capture.
- [ ] Promotion when reaching the opposite end.
- [ ] Promotion choices: Queen, Rook, Bishop, Knight.

## **2. Rook**

- [ ] Move horizontally.
- [ ] Move vertically.
- [ ] Move multiple squares in one direction.
- [ ] Cannot move through occupied squares.
- [ ] Can capture opponent pieces.
- [ ] Cannot capture own pieces.
- [ ] Stop movement at the first occupied square.
- [ ] Cannot move outside the board.

## **3. Bishop**

- [ ] Move diagonally in all four directions.
- [ ] Move multiple squares diagonally.
- [ ] Cannot move through occupied squares.
- [ ] Can capture opponent pieces.
- [ ] Cannot capture own pieces.
- [ ] Stop movement at the first occupied square.
- [ ] Cannot move outside the board.

## **4. Knight**

- [ ] Move in an L-shaped pattern.
- [ ] Move in all eight possible directions.
- [ ] Can jump over other pieces.
- [ ] Can capture opponent pieces.
- [ ] Cannot capture own pieces.
- [ ] Cannot move outside the board.

## **5. Queen**

- [ ] Move horizontally.
- [ ] Move vertically.
- [ ] Move diagonally.
- [ ] Move multiple squares in any allowed direction.
- [ ] Cannot move through occupied squares.
- [ ] Can capture opponent pieces.
- [ ] Cannot capture own pieces.
- [ ] Stop movement at the first occupied square.
- [ ] Cannot move outside the board.

## **6. King**

- [ ] Move one square horizontally.
- [ ] Move one square vertically.
- [ ] Move one square diagonally.
- [ ] Can capture opponent pieces.
- [ ] Cannot capture own pieces.
- [ ] Cannot move outside the board.
- [ ] Cannot move into an attacked square.
- [ ] Cannot move while leaving its own king in check.
- [ ] Kingside castling.
- [ ] Queenside castling.
- [ ] Cannot castle if the king has moved.
- [ ] Cannot castle if the relevant rook has moved.
- [ ] Cannot castle while in check.
- [ ] Cannot castle through an attacked square.
- [ ] Cannot castle into an attacked square.

## **7. General Movement Rules**

- [ ] Prevent movement beyond board boundaries.
- [ ] Prevent capturing own pieces.
- [ ] Allow capturing opponent pieces.
- [ ] Prevent sliding pieces from passing through other pieces.
- [ ] Remove captured pieces from the board.
- [ ] Update the board after a move.
- [ ] Track whose turn it is.
- [ ] Prevent consecutive moves by the same player.

## **8. Check and Legal Move Validation**

- [ ] Detect whether a king is in check.
- [ ] Calculate squares attacked by opponent pieces.
- [ ] Prevent moving into check.
- [ ] Prevent exposing your own king to check.
- [ ] Handle pinned pieces.
- [ ] Handle discovered checks.
- [ ] Handle double check.
- [ ] Handle check evasion.
- [ ] Detect checkmate.
- [ ] Detect stalemate.

## **9. Game State and Draw Rules**

- [ ] Track king movement.
- [ ] Track rook movement.
- [ ] Track en passant target square.
- [ ] Track half-move counter.
- [ ] Track full-move counter.
- [ ] Maintain move history.
- [ ] Implement undo.
- [ ] Implement redo.
- [ ] Detect threefold repetition.
- [ ] Detect fivefold repetition.
- [ ] Detect the fifty-move rule.
- [ ] Detect the seventy-five-move rule.
- [ ] Detect insufficient material.
- [ ] Support draw by agreement (multiplayer).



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
