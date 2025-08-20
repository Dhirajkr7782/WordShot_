const ALPHABETS = 'QWERTYUIOPASDFGHJKLZXCVBNM'.split('');

function LetterButtons({ text, guessedLetters, onLetterClick }) {
  const originalLetters = new Set((text || '').toUpperCase().split(''));
  const guessedLettersSet = new Set((guessedLetters || []).map((c) => c.toUpperCase()));

  const buttonStyle = (letter) => {
    if (guessedLettersSet.has(letter)) {
      return originalLetters.has(letter)
        ? 'bg-green-600 border-green-700'
        : 'border-black border-4 bg-red-600';
    }
    return 'bg-blue-600 border-blue-700 hover:bg-blue-700';
  };

  function handleLetterClick(event) {
    const characterOfTheLetter = event.currentTarget.value;
    onLetterClick?.(characterOfTheLetter);
  }

  return (
    <div className="flex flex-wrap justify-center max-w-3xl mx-auto">
      {ALPHABETS.map((letter) => (
        <button
          key={`button-${letter}`}
          value={letter}
          onClick={handleLetterClick}
          disabled={guessedLettersSet.has(letter)}
          className={`h-12 w-12 m-1 text-white rounded-md ${buttonStyle(letter)}`}
        >
          {letter}
        </button>
      ))}
    </div>
  );
}
export default LetterButtons;