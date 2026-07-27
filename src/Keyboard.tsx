type KeyboardProps = {
  activeLetters: string[];
  inactiveLetters: string[];
  addGuessedLetter: (letter: string) => void;
  disabled?: boolean;
};

const KEYS = [
  "ا", "ب", "پ", "ت", "ث", "ج", "چ", "ح", "خ", "د", "ذ", "ر", "ز", "ژ", "س",
  "ش", "ص", "ض", "ط", "ظ", "ع", "غ", "ف", "ق", "ک", "گ", "ل", "م", "ن", "و",
  "ه", "ی"
];

export function Keyboard({
  activeLetters,
  inactiveLetters,
  addGuessedLetter,
  disabled = false,
}: KeyboardProps) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(75px, 1fr))",
        gap: ".5rem",
      }}
    >
      {KEYS.map((key) => {
        const isActive = activeLetters.includes(key);
        const isInactive = inactiveLetters.includes(key);
        return (
          <button
            onClick={() => addGuessedLetter(key)}
            className={`btn ${isActive ? "active" : ""} ${isInactive ? "inactive" : ""}`}
            disabled={isInactive || isActive || disabled}
            key={key}
            style={{
              width: "100%",
              border: "3px solid black",
              background: "none",
              aspectRatio: "1 / 1",
              fontSize: "2.5rem",
              textTransform: "uppercase",
              padding: ".5rem",
              fontWeight: "bold",
              cursor: "pointer",
              color: "black",
            }}
          >
            {key}
          </button>
        );
      })}
    </div>
  );
}


