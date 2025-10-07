import { createContext, useCallback, useEffect, useState } from "react";
import words from "./listaPalavras.json";
import { Stickman } from "./components/Stickman";
import { StickmanWord } from "./components/StickmanWord";
import { Keyboard } from "./components/keyboard/Keyboard";

// type AppContextType = {
//   wordToGuess: string
// }

// const defaultAppContext: AppContextType = {
//   wordToGuess: ""
// };

// export const AppContext = createContext<AppContextType>(defaultAppContext);

function App() {
  const [wordToGuess, setwordToGuess] = useState(() => words[Math.floor(Math.random() * words.length)]);

  const [guessedLetters, setguessedLetters] = useState<string[]>([]);

  const incorrectLetters = guessedLetters.filter(letter => !wordToGuess.includes(letter));

  const activeLetter = guessedLetters.filter(letter => wordToGuess.includes(letter))

  const Loose = incorrectLetters.length >= 6
  const Win = wordToGuess.split('').every(letter => guessedLetters.includes(letter))

  const addGuessedLetter = useCallback((letter: string) => {
    if(guessedLetters.includes(letter) || Loose || Win) return
    setguessedLetters(currentLetters => [...currentLetters, letter])
  }, [guessedLetters])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const key = e.key
      if(!key.match(/^[a-z]$/)) return

      e.preventDefault()
      addGuessedLetter(key)
    }
    document.addEventListener("keypress", handler)

    return () => {
      document.removeEventListener("keypress", handler)
    }
  }, [guessedLetters])

  return (
    <div style={{
      maxWidth: "800px",
      display: "flex",
      flexDirection: "column",
      gap: "2rem",
      margin: "0 auto",
      alignItems: "center"
    }}>
      <div style={{
        fontSize: "2rem",
        textAlign: "center"
      }}>
       {Loose && "Você perdeu! - A palavra era: " + wordToGuess}
       {Win && "Parabéns você ganhou!"}
      </div>
      {/* <AppContext.Provider value={{wordToGuess}} > */}
        <Stickman numberOfGuesses={incorrectLetters.length}/>
        <StickmanWord guessedLetters={guessedLetters} wordToGuess={wordToGuess} />
        <div style={{alignSelf: "stretch"}}>
          <Keyboard disabled={Loose || Win} activeLetter={activeLetter} inactiveLetter={incorrectLetters} addGuessedLetter = {addGuessedLetter}/>
        </div>
        {Loose || Win ? <button style={{fontSize: "1.5rem"}} onClick={() => location.reload()}>Novo Jogo</button> : null}
    </div>
  )
}

export default App
