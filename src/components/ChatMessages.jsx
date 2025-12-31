import { useEffect, useRef } from "react"
import ChatMessage from "./ChatMessage"


function ChatMessages({chatMessages}){
    const chatMessagesRef = useRef(null)
    
  useEffect(() => {
    const containerElem = chatMessagesRef.current
    if(containerElem){
        containerElem.scrollTop = containerElem.scrollHeight
    }
  }, [chatMessages])


    return(
       <div 
       className="container-messages"
        ref={chatMessagesRef}
       >
        {
            chatMessages.map((chatMessage) => {
                return (
                <ChatMessage 
                    key={chatMessage.id}
                    message={chatMessage.message}
                    sender={chatMessage.sender}
                />
            )})
        }
       </div>
    )
}

export default ChatMessages