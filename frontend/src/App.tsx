import "./App.css";
import { useEffect, useState } from "react";
import { type GameStatus, isWin, MAX_GUESSES, scoreGuess, WORD_LENGTH } from "./game"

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
      <div>{status}</div>
      <div className="game-board-grid">
        {Array.from({ length: MAX_GUESSES }).map((_, rowIndex) => {
          const word = rowIndex === guesses.length ? currentGuess : guesses[rowIndex] ?? "";
          const results = rowIndex < guesses.length ? scoreGuess(word, ANSWER) : [];
          return ( 
            <div key={rowIndex} className='game-board-row'>
              {Array.from({ length : WORD_LENGTH }).map((__, colIndex) => {
                const letter = word[colIndex] || '';

                return (
                  <div key={colIndex} className={`game-board-tile ${results[colIndex] ?? ""}`}>
                    {letter}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
      
    </div>
  );
}

export default App;