import { useEffect, useState } from "react";
import { type GameStatus, isWin, MAX_GUESSES, WORD_LENGTH } from "./game"

const ANSWER = "APPLE" // hard coded for now

function App() {
  const [guesses, setGuesses] = useState<string[]>([]);
  const [currentGuess, setCurrentGuess] = useState<string>("");
  const [status, setStatus] = useState<GameStatus>("playing");

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (status === "playing") {
        if (/^[a-zA-Z]$/.test(e.key) && currentGuess.length < WORD_LENGTH) {
          setCurrentGuess(`${currentGuess}${e.key.toUpperCase()}`)
        }
        else if (e.key === "Backspace") {
          const newGuess = currentGuess.slice(0, -1);
          setCurrentGuess(newGuess)
        }
        else if (e.key === "Enter" && currentGuess.length == WORD_LENGTH) {
          setGuesses([...guesses, currentGuess]);
          setCurrentGuess("");

          if (isWin(currentGuess, ANSWER)) {
            setStatus("won");
          }
          else if (guesses.length + 1 === MAX_GUESSES) {
            setStatus("lost");
          }
        }
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentGuess, guesses, status]);

  return (
    <div>
      <ul>
        {guesses.map((guess, i) => <li key={i}>{guess}</li>)}
      </ul>

      <div>{currentGuess}</div>
      <div>{status}</div>
    </div>
  );
}

export default App;