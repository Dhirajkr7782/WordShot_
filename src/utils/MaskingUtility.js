// Returns an array like ["H", "_", "_", "_", " ", "A", ...]
export default function getAllCharacters(originalWord, guessedLetters) {
  if (!originalWord) return [];
  const guessed = new Set((guessedLetters || []).map((ch) => ch.toUpperCase()));

  return originalWord.toUpperCase().split('').map((char) => {
    if (char === ' ') return ' ';
    return guessed.has(char) ? char : '_';
  });
}