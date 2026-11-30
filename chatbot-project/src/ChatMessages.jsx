import { useEffect, useRef } from "react";
import ChatMessage from "./ChatMessage";

function ChatMessages({ messages }) {
  const chatMessagesRef = useRef(null);
  useEffect(() => {
    const c = chatMessagesRef.current;
    if (c) {
      c.scrollTop = c.scrollHeight;
    }
  }, [messages]);
  return (
    <div className="chat-messages-container" ref={chatMessagesRef}>
      {
        messages.map((message) => {
          return (
            <ChatMessage
              text={message.text}
              sender={message.sender}
              key={message.id}
            />
          );
        })
      }
    </div>
  );
}

export default ChatMessages;
