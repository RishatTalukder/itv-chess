import React from "react";

export const BoardRankNotations = () => {
  const row_notations = ["8", "7", "6", "5", "4", "3", "2", "1"];
  return (
    <div className="grid grid-rows-8 w-6">
      {row_notations.map((notation) => (
        <div key={notation} className="flex items-center justify-center">
          {notation}
        </div>
      ))}
    </div>
  );
};

export const BoardFileNotations = () => {
  const column_notations = ["a", "b", "c", "d", "e", "f", "g", "h"];
  return (
    <div className="grid grid-cols-8 ml-6">
      {column_notations.map((notation) => (
        <div key={notation} className="text-center">
          {notation}
        </div>
      ))}
    </div>
  );
};
