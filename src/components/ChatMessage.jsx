import './ChatMessage.css';

export const ChatMessage = ({ message, sender }) => (
    <div className={
        sender === 'user'
        ? 'chat-message-user'
        : 'chat-message-robot'
    }>
        {sender === 'robot' && (
            <div className="chat-message-profile" aria-label="Robot">
                R
            </div>
        )}

        <div className="chat-message-text">
            {message}
        </div>

        {sender === 'user' && (
            <div className="chat-message-profile" aria-label="User">
                U
            </div>
        )}
    </div>
);