import { useState } from "react";

const ModeTracker = () => {
  const messages = {
    "😢": "মন খারাপ? একটু বিরতি নাও",
    "😑": "ঠিক আছে, চলছে চলুক",
    "😊": "ভালো লাগছে জেনে ভালো লাগলো",
    "😀": "দারুণ! এই এনার্জি ধরে রাখো",
    "😍": "আজ তোমার দিনটা অসাধারণ",
  };

  const [selectedMood, setSelectedMood] = useState(null);
  const messagesKeys = Object.keys(messages);
  return (
    <div className="mood-tracker-parent">
      <h2>Mood Tracker</h2>
      <div className="emoji-parent">
        {messagesKeys.map((emoji) => {
          return (
            <button
              className="emoji-btn"
              onClick={() => {
                setSelectedMood(emoji);
              }}
            >
              {emoji}
            </button>
          );
        })}
      </div>
      <p>{messages[selectedMood]}</p>
    </div>
  );
};

export default ModeTracker;
