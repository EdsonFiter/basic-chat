import { useState } from "react"
import { v4 } from "uuid"
function ChatInput({chatMessages, setChatMessages}){
    const [message, setMessage] = useState('')
    function changeMessage(event){
        setMessage(event.target.value)
    }

    function sendMessage(){
        
        const newMessage = [
            ...chatMessages,
            {
                message: message,
                sender: 'user',
                id: v4()
            }
        ]

        setChatMessages([
            ...newMessage,
            {
                message: 'Nice to mee you',
                sender: 'robot',
                id: v4()
            }
        ])

        setMessage('')
    }

    return(
        <div className="container-input-message">
            <input 
                className="chat-input"
                type="text"  
                onChange={changeMessage}
                value={message}
            />
            <button 
            className="send-button"
            onClick={sendMessage}>Send</button>
        </div>
    )
}
export default ChatInput