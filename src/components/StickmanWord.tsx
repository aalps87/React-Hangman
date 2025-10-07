
type WordProps = {
    guessedLetters: string[],
    wordToGuess: string
}

export const StickmanWord = ({guessedLetters, wordToGuess}: WordProps) => {
    const word = wordToGuess
  return (
    <div style={{display: "flex", gap: "0.25rem", fontSize: "6rem", fontWeight: "bold", textTransform: "uppercase", fontFamily: "monospace"}}>
      {word.split("").map((letter, index) => (
        <span style={{display: "flex"}} key={index}>
          <span style={{borderBottom: ".1em solid black", wordSpacing: "0.25em"}}>
            <span style={{visibility: guessedLetters.includes(letter) ? "visible" : "hidden"}}>{letter}</span>
          </span>
        </span>
      ))}
    </div>
  )
}


