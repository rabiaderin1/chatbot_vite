import RobotProfileImage from '../assets/greenrobot.png';
import UserProfileImage from "../assets/greenuserlogo.png";
import './ChatMessage.css';
export const ChatMessage = ({ message, sender }) => (
    <div className= {
        sender ==='user' 
        ? 'chat-message-user' 
        : 'chat-message-robot'
    } >
        {sender === 'robot' && (
            <img src={RobotProfileImage} 
            className="chat-message-profile" 
            />
        )}

        <div className="chat-message-text">
            {message}
        </div>

        {sender === 'user' && (
            <img src={UserProfileImage} 
            className="chat-message-profile" />
        )}
    </div>
);