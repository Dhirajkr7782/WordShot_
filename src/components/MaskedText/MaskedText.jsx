import getAllCharacters from '../../utils/MaskingUtility';

function Maskedtext({ text, guessedLetters }) {
  const maskedString = getAllCharacters(text, guessedLetters);
  return (
    <div className="tracking-widest text-2xl font-mono my-4 flex flex-wrap justify-center">
      {maskedString.map((letter, index) => (
        <span key={index} className="mx-1">
          {letter}
        </span>
      ))}
    </div>
  );
}
export default Maskedtext;