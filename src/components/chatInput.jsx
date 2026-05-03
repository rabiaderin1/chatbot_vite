import { useState } from 'react';
import { Chatbot } from 'supersimpledev';
import './ChatInput.css';
export function ChatInput({chatMessages, setChatMessages}){
    const [inputText, setInputText] = useState('');
    
    function saveInputText(event){
        setInputText(event.target.value);
    }
    
    function sendMessage(){
        const newVariableChatMessages = [
            ...chatMessages,
            {
                message: inputText,
                sender: 'user',
                id: crypto.randomUUID()
            }
        ]
        setChatMessages(newVariableChatMessages);
        const response= Chatbot.getResponse(inputText);

        setChatMessages([
            ...newVariableChatMessages,
            {
                message: response,
                sender: 'robot',
                id: crypto.randomUUID()
            }
        ]);

        setInputText('');
    }
    
    return(
        <div className ="chat-input-container">
            <input
                placeholder="Send a message to chatbot"
                size="30"
                onChange={saveInputText}
                value={inputText}
                className="chat-input"
            />
            <button 
            onClick={sendMessage}
            className ="send-button"
            >Send</button>

            <button
            onClick={sendMessage}
            className="send-message1">
            send message
            </button>
        </div>
    );
}