import manImg from'../assets/man.png'
import womanImg from'../assets/woman.png'

function ChatMessage({message, sender}){
    return(
        <div className={sender==='user'? 'chat-message user-message' : 'chat-message robot-message'}>
            {sender === 'robot' && (<img src={womanImg} width={40}/>)}
                <div className='text-message'>{message}</div>
            {sender === 'user' && (<img src={manImg} width={40}/>)}
        </div>
    )
}

export default ChatMessage