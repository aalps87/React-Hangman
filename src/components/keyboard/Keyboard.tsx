import styles from "./Keyboard.module.css"

type KeyboardProps = {
  disabled: boolean,
  activeLetter: string[],
  inactiveLetter: string[],
  addGuessedLetter: (letter: string) => void
}

const keys = [
    "a", "b", "c", "d", "e", "f", "g", "h", "i", "j",
    "k", "l", "m", "n", "o", "p", "q", "r", "s", "t",
    "u", "v", "w", "x", "y", "z"
]


export const Keyboard = ({activeLetter, inactiveLetter, addGuessedLetter, disabled = false}: KeyboardProps) => {
  return (
    <div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(75px, 1fr))", gap: "0.5rem"}}>
      {keys.map(key => {
        const isActive = activeLetter.includes(key)
        const isInactive = inactiveLetter.includes(key)
        return (
          <button
            className={`${styles.btn} ${isActive ? styles.active : ""} ${isInactive ? styles.inactive : ""}`}
            key={key}
            onClick={() => addGuessedLetter(key)}
            disabled={isActive || isInactive || disabled }
            style={{fontSize: "2rem"}}
          >
            {key}
          </button>
        )
      })}
    </div>
  )
}


