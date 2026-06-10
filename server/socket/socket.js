import catchSocket from "../utils/catchAsyncSocket.js";

export function socketHandler(io) {
  // io.use(isAuthSocket);  use middleware for socket req

  io.on("connection", (socket) => {

    console.log("socket connected")
    socket.on(
      "startContainer",
      catchSocket((data) => {
        // fn to handle operation
      }
      )
    );

    socket.on("stopServer", catchSocket((data) => {
      // fn to handle operation 
    }));
    
    
    socket.on("disconnect", () => {
      // fn to disconnect
      console.log("socket disconnected")
    });


  });
}
