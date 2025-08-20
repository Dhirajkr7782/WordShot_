// {the word which is given as input and is expected to be guesses}-originalWord
// {letters which are guessed by the user already} guessedLetters
// ex-originalWord:HUMBLE;
// guessLetters: ['H','M','E']
// return -> "H _ M _ E"



function getAllCharacters(originalWord, guessedLetters){
    
    guessedLetters=guessedLetters.map(letter=>letter.toUpperCase());
    const guessedLettersSet=new Set(guessedLetters);

    const result = originalWord.toUpperCase().split('').map(char=>{
        if(guessedLettersSet.has(char)){
            return char;
        }else{
            return "_";
        }
    });
    return result;
}
export default getAllCharacters;
