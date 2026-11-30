import { useState } from 'react';
import { Chatbot } from 'supersimpledev';
import './App.css';
import ChatInput from './ChatInput';
import ChatMessages from './ChatMessages';

function App() {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // read more about about 'functional state update'
  async function handleOnSend(text) {

    // update messages with new question
    setMessages(previous => [
      ...previous,
      {
        id: crypto.randomUUID(),
        text: text,
        sender: 'user',
      }
    ])

    // handle the response
    setMessages(previous => [
      ...previous,
      {
        id: crypto.randomUUID(),
        text: 'loading...',
        sender: 'robot',
      }
    ])
    setIsLoading(true);
    const response = await Chatbot.getResponseAsync(text);
    setIsLoading(false);
    setMessages(previous => {
      const temp = [...previous];
      temp.pop();
      return [
        ...temp,
        {
          id: crypto.randomUUID(),
          text: response,
          sender: 'robot',
        }
      ]
    });
  }

  return (
    <div className="app-container">
      <ChatMessages messages={messages} />
      <ChatInput onSend={handleOnSend} isLoading={isLoading} />
    </div>
  );
}

export default App
