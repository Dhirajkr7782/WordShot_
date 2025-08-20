// src/pages/StartGame.jsx
import React, { useState } from "react";
import useStore from "../store/gameStore.js";
import Keyboard from "../components/Keyboard";
import Button from "../components/button/Button.jsx";

function StartGame() {
  const { word, setWord, guessedLetters, guessLetter, gameOver, gameWon } = useStore();
  const [inputWord, setInputWord] = useState("");
  const [gameStarted, setGameStarted] = useState(false);

  const start = () => {
    if (inputWord.trim()) {
      setWord(inputWord.toUpperCase());
      setGameStarted(true);
    }
  };

  const maskedWord = word
    ? word
        .split("")
        .map((ch) => (guessedLetters.includes(ch) ? ch : "_"))
        .join(" ")
    : "";

  return (
    <div className="flex flex-col items-center p-6 min-h-screen bg-gray-50">
      <h2 className="text-2xl font-bold mb-4">👥 Multiplayer Mode</h2>

      {!gameStarted ? (
        <div className="flex flex-col gap-4 items-center">
          <input
            type="password"
            value={inputWord}
            onChange={(e) => setInputWord(e.target.value)}
            placeholder="Enter word for opponent"
            className="border p-2 rounded"
          />
          <Button text="Start Game" onClickHandler={start} />
        </div>
      ) : (
        <>
          <p className="mb-6 text-2xl tracking-widest">{maskedWord}</p>

          {!gameOver ? (
            <Keyboard onKeyPress={(letter) => guessLetter(letter)} />
          ) : (
            <p className="text-xl font-bold">
              {gameWon ? "🎉 You Won!" : "❌ Game Over"}
            </p>
          )}
        </>
      )}
    </div>
  );
}

export default StartGame;
