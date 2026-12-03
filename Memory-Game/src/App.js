import "./App.css";
import Card from "./components/Card";
import { useState, useRef, useEffect } from "react";

const cardImages = [
  { src: "A", matched: false },
  { src: "B", matched: false },
  { src: "C", matched: false },
  { src: "D", matched: false },
  { src: "E", matched: false },
];

function App() {
  const [cards, setCards] = useState([]);
  const [turns, setTurns] = useState(0);

  const [choiceOne, setChoiceOne] = useState(null);
  const [choiceTwo, setChoiceTwo] = useState(null);
  const [disabled, setDisabled] = useState(false);

  // Store the timeout so a new game can cancel it.
  const mismatchTimeout = useRef(null);

  // True once every card in the deck has been matched
  const isGameWon = cards.length > 0 && cards.every((card) => card.matched);

  // Reset choices & increment turn counter
  const resetTurn = () => {
    setChoiceOne(null);
    setChoiceTwo(null);
    setTurns((prevTurns) => prevTurns + 1);
    setDisabled(false);
  };

  // Shuffle cards and reset turn counter
  const shuffleCards = () => {
    if (mismatchTimeout.current) {
      clearTimeout(mismatchTimeout.current);
      mismatchTimeout.current = null;
    }

    const shuffledCards = [...cardImages, ...cardImages]
      .sort(() => Math.random() - 0.5)
      .map((card) => ({ ...card, id: Math.random() }));

    setChoiceOne(null);
    setChoiceTwo(null);
    setCards(shuffledCards);
    setTurns(0);
    setDisabled(false);
  };

  // Handle a card choice
  const handleChoice = (card) => {
    if (!disabled) {
      choiceOne ? setChoiceTwo(card) : setChoiceOne(card);
    }
  };

  // Compare two selected cards
  useEffect(() => {
    if (choiceOne && choiceTwo) {
      setDisabled(true);
      if (choiceOne.src === choiceTwo.src) {
        setCards((prevCards) =>
          prevCards.map((card) =>
            card.src === choiceOne.src ? { ...card, matched: true } : card
          )
        );
        resetTurn();
      } else {
        mismatchTimeout.current = setTimeout(() => {
          resetTurn();
        }, 1000);
      }
    }
  }, [choiceOne, choiceTwo]);

  // Start a game automatically on initial load
  useEffect(() => {
    shuffleCards();
  }, []);

  return (
    <div className="App">
      <h1>Memory Game</h1>
      <button onClick={shuffleCards}>New Game</button>

      {/* Attempts Counter */}
      <p style={{ margin: "12px 0", fontSize: "1.1rem" }}>
        Attempts: <strong>{turns}</strong>
      </p>

      {/* Winning Statement */}
      {isGameWon && (
        <div
          className="win-banner"
          style={{
            padding: "12px 20px",
            margin: "12px auto",
            maxWidth: "380px",
            backgroundColor: "#d4edda",
            color: "#155724",
            borderRadius: "8px",
            fontWeight: "bold",
          }}
        >
          🎉 You won in {turns} attempts!
        </div>
      )}

      {/* Card Grid */}
      <div className="card-grid">
        {cards.map((card) => (
          <Card
            key={card.id}
            card={card}
            handleChoice={handleChoice}
            flipped={card === choiceOne || card === choiceTwo || card.matched}
            disabled={disabled}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
