import React from "react";
export function ChessSquare({
  rowIndex,
  colIndex,
}: {
  rowIndex: number;
  colIndex: number;
}) {
  return (
    <div
      key={`${rowIndex}-${colIndex}`}
      className={`aspect-square w-full ${(rowIndex + colIndex) % 2 === 0 ? "bg-[#EEEED2]" : "bg-[#769656]"}`}
    >
      {/* {rowIndex}-{colIndex} */}
    </div>
  );
}
