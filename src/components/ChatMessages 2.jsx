import { useEffect, useRef } from 'react';
import { ChatMessage } from './ChatMessage';
import './ChatMessages.css';
function ChatMessages({
    chatMessages}){
        const chatMessagesRef =useRef
        (null);
        useEffect(() => {
            const containereElem=chatMessagesRef.current;
            if (containereElem){
                containereElem.scrollTop =containereElem.scrollHeight;
            }
        }, [chatMessages]);
    function sendMessage(){
        // your logic here
    }
        return( 
        <div 
        className="chat-messages-container"
        ref ={chatMessagesRef}>
            {chatMessages.map(
                (chatMessage) => (
                    <ChatMessage
                        message={chatMessage.message}
                        sender={chatMessage.sender}
                        key={chatMessage.id}
                    />
                )
            )}
        </div>
    );
}
export default ChatMessages;