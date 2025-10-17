import React, { useEffect, useRef } from 'react'
import { useState } from 'react'
import './App.css'

function App() {
  const[messages  , setMessages] = useState(["start messaging youre identity not reveal here "])
  const wsRef = useRef();
  const inputref = useRef();
  useEffect(()=>{
    const ws = new WebSocket("ws://localhost:8080");
    ws.onmessage = (event) =>{
      setMessages((m) => [...m, event.data]);
    }  
    wsRef.current = ws;

    ws.onopen = ()=>{
      ws.send(JSON.stringify({
        "type" : "join",
        payload : {
          roomId : "red"
        }
      }))
    }
    return () => {
      ws.close()
    }
  },[])

  return (
    <>
     <div className='rapperdiv h-fit w-[100vw] relative overflow-hidden'>
         <div className='flex flex-col h-fit  w-full'>
          <div className='h-[90vh] w-[85vw] w-full bg-black'>
           <h1 className='text-white font-bold text-[20px] ml-[9vw] mt-[2vh]' >Anonyms Chatroom</h1>
           <div>
           {messages.map(message => <div className='flex gap-3 ml-[8.5vw] mt-[5vh]'> 
            <img className='h-[7vh] rounded-full mt-1' src="
            https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png" alt="" /> 
          <span className='bg-[grey] text-black rounded p-4 '>            
            {message} 
          </span>
        </div>)}
           </div>
          </div>
          <div className='flex gap-5 h-[10vh] w-full bg-black'>
          <p className='absolute text-white ml-[10.5vw] -mt-[3vh] font-bold '>Message:</p>
           <input ref={inputref} className='text-black bg-[grey] h-[7vh] w-[75vw] mt-2 ml-[10vw] rounded-[10px]' type="text"/>
           <button className='h-[7vh] w-[10vw] bg-[grey] text-[15px] mt-[1vh] rounded-lg cursor-pointer' onClick={()=>{
            const message = inputref.current?.value?.trim();
            if(!message) return;
            
            wsRef.current.send(JSON.stringify({
              type:"chat",
              payload: {
                message : message
              }
            }))
            inputref.current.value = "";
           }}>Send </button>
          </div>
         </div>
     </div>
    </>
  )
}

export default App
