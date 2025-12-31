import {useState } from 'react'
import ChatInput from './components/ChatInput'
import ChatMessages from './components/ChatMessages'
import "./App.css"
function App(){
  const [chatMessages, setChatMessages] = useState([
    {
      id: 1,
      message: 'Hi, My name is  Edson',
      sender: 'user'
    },
    {
      id: 2,
      message: 'Hi, My name is  Mária',
      sender: 'robot'
    }
  ])
  return(
    <div className='container'>
      <ChatMessages chatMessages={chatMessages}  />
      <ChatInput chatMessages={chatMessages} setChatMessages={setChatMessages} />
    </div>
  )
  
}

export default App