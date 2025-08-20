import React from "react";
import { Link } from "react-router-dom";
import Button from "../components/button/Button";

function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
      <h1 className="text-4xl font-bold mb-6 text-gray-800">🎮 Hangman Game</h1>
      <p className="text-lg text-gray-600 mb-10 text-center max-w-lg">
        Welcome to the classic Hangman game! Guess the word before the hangman is
        complete. Challenge yourself in single-player mode or play with a friend.
      </p>

      <div className="flex flex-col gap-4 w-full max-w-sm">
        <Link to="/play">
          <Button text="▶️ Play Game" styleType="primary" />
        </Link>
        <Link to="/start">
          <Button text="👥 Multiplayer" styleType="secondary" />
        </Link>
        <Link to="/leaderboard">
          <Button text="🏆 Leaderboard" styleType="secondary" />
        </Link>
      </div>
    </div>
  );
}

export default Home;
