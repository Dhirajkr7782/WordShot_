// src/store/gameStore.js
import { create } from "zustand";

const words = ["REACT", "JAVASCRIPT", "PROGRAMMING", "DEVELOPER", "OPENAI", "HANGMAN"];

const useStore = create((set) => ({
  word: "",
  guessedLetters: [],
  wrongGuesses: 0,
  maxGuesses: 6,
  gameOver: false,
  gameWon: false,
  score: 0,   

  
  startGame: () => {
    const randomWord = words[Math.floor(Math.random() * words.length)];
    set({
      word: randomWord,
      guessedLetters: [],
      wrongGuesses: 0,
      gameOver: false,
      gameWon: false,
    });
  },

  // Multiplayer mode: set custom word
  setWord: (newWord) =>
    set({
      word: newWord,
      guessedLetters: [],
      wrongGuesses: 0,
      gameOver: false,
      gameWon: false,
    }),

  guessLetter: (letter) =>
  set((state) => {
    if (state.guessedLetters.includes(letter) || state.gameOver) {
      return state;
    }

    const newGuessed = [...state.guessedLetters, letter];
    const isCorrect = state.word.includes(letter);

    const wrongGuesses = isCorrect ? state.wrongGuesses : state.wrongGuesses + 1;

    const gameWon = state.word.split("").every(
      (l) => l === " " || newGuessed.includes(l)
    );
    const gameOver = gameWon || wrongGuesses >= state.maxGuesses;

    return {
      guessedLetters: newGuessed,
      wrongGuesses,
      gameOver,
      gameWon,
    };
  }),



  // ✅ Reset the game (clear word + guesses, keep score if needed)
  resetGame: () =>
    set({
      word: "",
      guessedLetters: [],
      wrongGuesses: 0,
      gameOver: false,
      gameWon: false,
    }),

  // ✅ Score handling
  increaseScore: () =>
    set((state) => ({
      score: state.score + 1,
    })),
}));

export default useStore;
