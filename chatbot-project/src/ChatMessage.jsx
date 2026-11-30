import LoadingGif from './assets/loading-spinner.gif';
import RobotImg from './assets/robot.png';
import UserImg from './assets/user.png';
import './ChatMessage.css';

function ChatMessage({ text, sender }) {
  return (
    <div
      className={
        sender === 'robot'
          ? 'chat-message-robot'
          : 'chat-message-user'
      }
    >
      {sender === 'robot' && (
        <img src={RobotImg} className="chat-message-profile" />
      )}
      <div className="chat-message-text">
        {text !== 'loading...'
          ? text
          : <img
            className="chat-message-profile"
            src={LoadingGif}
          />}
      </div>
      {sender !== 'robot' && (
        <img src={UserImg} className="chat-message-profile" />
      )}
    </div>
  );
}

export default ChatMessage;
