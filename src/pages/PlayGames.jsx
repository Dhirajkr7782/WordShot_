import React, { useEffect, useState } from "react";
import useStore from "../store/gameStore";
import Keyboard from "../components/Keyboard";
import Button from "../components/button/Button";

function PlayGames() {
  const {
  word,
  guessedLetters,
  setWord,
  guessLetter,   // 👈 use guessLetter
  resetGame,
  score,
  increaseScore,
} = useStore();


  const [timeLeft, setTimeLeft] = useState(60);
  const [status, setStatus] = useState("playing"); // playing | won | lost

  // Pick random word
  const fetchNewWord = async () => {
  try {
    const res = await fetch("/words.json");
    if (!res.ok) throw new Error("Failed to load words.json");

    const words = await res.json();

    if (!Array.isArray(words) || words.length === 0) {
      throw new Error("words.json must be a non-empty array");
    }

   const randomWord = words[Math.floor(Math.random() * words.length)];
const actualWord =
  typeof randomWord === "string"
    ? randomWord
    : randomWord.wordValue; // ✅ use wordValue

setWord(actualWord.toLowerCase());

  } catch (error) {
    console.error("Error fetching word:", error.message);
    setWord("default"); // fallback word so game runs
  }
};



  useEffect(() => {
    if (!word) fetchNewWord();
  }, [word]);

  // Timer
  useEffect(() => {
    if (status !== "playing") return;

    if (timeLeft === 0) {
      setStatus("lost");
      return;
    }

    const timer = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft, status]);

  // Masked word
  const maskedWord = word
    ? word
        .split("")
        .map((ch) => (guessedLetters.includes(ch) ? ch : "_"))
        .join(" ")
    : "";

  // Wrong guesses
  const wrongGuesses = guessedLetters.filter((l) => word && !word.includes(l));

  // Check win/lose
  useEffect(() => {
    if (!word) return;

    if (wrongGuesses.length >= 6) {
      setStatus("lost");
    } else if (word.split("").every((ch) => guessedLetters.includes(ch))) {
      setStatus("won");
      increaseScore();

      // Save score
      const scores = JSON.parse(localStorage.getItem("scores") || "[]");
      scores.push({
        word,
        score: score + 1,
        date: new Date().toLocaleString(),
      });
      localStorage.setItem("scores", JSON.stringify(scores));
    }
  }, [guessedLetters, word, wrongGuesses, increaseScore, score]);

  // Restart game
  const handleRestart = () => {
    resetGame(); // clears guessed letters + word
    setTimeLeft(60);
    setStatus("playing");
    fetchNewWord(); // always fetch new word
  };

  // Next word (without resetting score)
  const handleNewWord = () => {
    resetGame();
    setTimeLeft(60);
    setStatus("playing");
    fetchNewWord();
  };

  return (
    <div className="flex flex-col items-center p-6 min-h-screen bg-gray-50">
      <h2 className="text-2xl font-bold mb-4">🎯 Play Game</h2>

      <p className="mb-2">⏳ Time Left: {timeLeft}s</p>
      <p className="mb-2">🏆 Score: {score}</p>
      <p className="mb-2 text-red-600">❌ Wrong Guesses: {wrongGuesses.length} / 6</p>

      <p className="mb-6 text-2xl tracking-widest">{maskedWord}</p>

<Keyboard
  onKeyPress={(letter) => status === "playing" && guessLetter(letter)}
  disabledLetters={guessedLetters}
/>


      {status !== "playing" && (
        <div className="mt-6 text-center">
          {status === "won" ? (
            <p className="text-green-600 font-bold text-xl">🎉 You Won!</p>
          ) : (
            <p className="text-red-600 font-bold text-xl">
              💀 You Lost! Word: {word}
            </p>
          )}

          <div className="mt-4 flex gap-4">
            <Button text="🔄 Restart" onClickHandler={handleRestart} />
            <Button text="🆕 New Word" onClickHandler={handleNewWord} />
          </div>
        </div>
      )}
    </div>
  );
}

export default PlayGames;
