// src/components/Keyboard.jsx
import React from "react";

const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

function Keyboard({ onKeyPress, disabledLetters = [] }) {
  return (
    <div className="grid grid-cols-9 gap-2 max-w-lg mx-auto">
      {letters.map((letter) => (
        <button
          key={letter}
          onClick={() => onKeyPress(letter)}
          disabled={disabledLetters.includes(letter)}
          className={`px-3 py-2 rounded font-bold uppercase 
            ${disabledLetters.includes(letter)
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-blue-500 hover:bg-blue-600 text-white"}`}
        >
          {letter}
        </button>
      ))}
    </div>
  );
}

export default Keyboard;
