require(Modules.WebSockets);

// Incoming call scenario that bridges audio to a WebSocket gateway.
VoxEngine.addEventListener(AppEvents.CallAlerting, (e) => {
  const call = e.call;
  call.addEventListener(CallEvents.Connected, () => {
    // Replace with the publicly reachable URL of the gateway.
    const ws = VoxEngine.createWebSocket('wss://your-gateway.example.com');

    ws.addEventListener(WebSocketEvents.Connected, () => {
      // Establish duplex audio between the call and the gateway.
      call.sendMediaTo(ws);
      ws.sendMediaTo(call);
    });

    ws.addEventListener(WebSocketEvents.Message, (event) => {
      // Log any text messages from the gateway.
      Logger.write(event.text);
    });
  });

  call.answer();
});
