import './App.css'
import { useState, useEffect } from 'react'
import { Words } from './Words'
import HangmanDrawing from './HangmanDrawing';

function App() {
  const [wordtoguess, setWordtoguess] = useState<string>("");
  const [guessedword, setGuessword] = useState<string[]>([]);
  const [numberOfGuesses, setNumberOfGuesses] = useState<number>(0);

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * Words.length);
    setWordtoguess(Words[randomIndex]);
  }, []);

  return (
    <div
      style={{
        maxWidth: "800px",
        display: "flex",
        flexDirection: "column",
        gap: "2rem",
        margin: "0 auto",
        alignItems: "center",
      }}
      >
     <div style={{fontSize:'2rem' , textAlign : 'center'}}
     >lose win</div>
      <HangmanDrawing numberOfGuesses={numberOfGuesses} />
      
    </div>
  )

}

export default App