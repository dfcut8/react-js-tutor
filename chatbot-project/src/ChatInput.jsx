import { useState } from "react";
import './ChatInput.css';

function ChatInput({ onSend, isLoading }) {
  const [inputText, setInputText] = useState('');

  function handleInputOnChange(event) {
    setInputText(event.target.value);
  }

  function handleButtonOnClick() {
    onSend(inputText);
    setInputText('');
  }

  return (
    <div className="chat-input-container">
      <input
        placeholder="Send a message to bot"
        value={inputText}
        onChange={handleInputOnChange}
        className="chat-input"
      />
      <button
        onClick={handleButtonOnClick}
        className={isLoading ? 'send-button-red' : 'send-button'}
        disabled={isLoading}
      >Send</button>
    </div>
  );
}

export default ChatInput;
