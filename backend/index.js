const WebSocket = require('ws');
const wss = new WebSocket.Server({ port: 8080 });
//interface User {
//   socket : WebSocket;
//   room : String;
//}
let allsockets = [];
wss.on("connection" , (socket)=>{
 socket.on("message" , (message)=>{
    const parsedmessage = JSON.parse(message);
    if(parsedmessage.type == "join"){
      console.log("user connected room" + parsedmessage.payload.roomId)
        allsockets.push({
         socket,
         room : parsedmessage.payload.roomId
        })
    }
    if(parsedmessage.type == "chat"){
      console.log("user wants to chat with us")
      let currentUserRoom = null;
      for(let i = 0 ; i < allsockets.length; i++){
         if (allsockets[i].socket == socket){
            currentUserRoom = allsockets[i].room
            break;
         }
      }
      if (!currentUserRoom) {
         console.log("⚠️ User not in any room");
         return;
       }
    
    for(let i = 0 ; i< allsockets.length ; i++){
      if(allsockets[i].room == currentUserRoom){
         allsockets[i].socket.send(parsedmessage.payload.message)
      }
    }
   }
 })
})  