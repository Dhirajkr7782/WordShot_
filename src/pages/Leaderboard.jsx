import React, { useEffect, useState } from "react";

function Leaderboard() {
  const [scores, setScores] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("scores") || "[]");
    setScores(saved.reverse().slice(0, 10)); // show latest 10
  }, []);

  return (
    <div className="flex flex-col items-center p-6 min-h-screen bg-gray-50">
      <h2 className="text-2xl font-bold mb-6">🏆 Leaderboard</h2>
      {scores.length === 0 ? (
        <p className="text-gray-600">No scores yet. Play a game to get started!</p>
      ) : (
        <ul className="w-full max-w-md bg-white shadow rounded-lg p-4">
          {scores.map((s, idx) => (
            <li
              key={idx}
              className="flex justify-between border-b py-2 last:border-none"
            >
              <span>{s.word}</span>
              <span>Score: {s.score}</span>
              <span className="text-gray-500 text-sm">{s.date}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Leaderboard;
