const post = {
    blocks: [
        { type: "p", text: "\"Real time\" covers two different needs. Socket.IO sends small messages through your server. WebRTC sends audio, video or data directly between users. Video calls usually need both." },

        { type: "h2", text: "Pick the right tool" },
        { type: "table", head: ["Need", "Use"], rows: [
            ["Notifications, chat, live dashboards", "Socket.IO"],
            ["Updates in one direction only", "Server-sent events"],
            ["Audio and video calls", "WebRTC"],
            ["Data that changes every minute", "Polling. It's fine"],
        ] },

        { type: "h2", text: "Socket.IO: rooms and authentication" },
        { type: "code", lang: "javascript", code: `import { Server } from "socket.io";

export function startRealtime(httpServer, { verifyToken, canView }) {
  const io = new Server(httpServer, { cors: { origin: "https://app.example.com" } });

  // Check who it is before the connection is accepted
  io.use(async (socket, next) => {
    try {
      socket.data.user = await verifyToken(socket.handshake.auth.token);
      next();
    } catch {
      next(new Error("unauthorized"));
    }
  });

  io.on("connection", (socket) => {
    socket.on("project:join", async (projectId, reply) => {
      const allowed = await canView(socket.data.user, projectId);
      if (allowed) socket.join("project:" + projectId);
      reply({ ok: allowed });
    });
  });

  return {
    taskChanged: (projectId, task) => io.to("project:" + projectId).emit("task:changed", task),
  };
}` },
        { type: "p", text: "Being logged in isn't enough: check permission again every time a user joins a room." },

        { type: "h2", text: "Reconnecting without losing messages" },
        { type: "p", text: "Phones lose their connection all the time. Socket.IO reconnects on its own, but messages sent in between are normally gone. After each reconnect, fetch the current state over HTTP, then continue with live updates." },

        { type: "h2", text: "More than one server" },
        { type: "p", text: "Each server knows only its own connections. Add the Redis adapter so a message sent from one server reaches users on the others, and turn on sticky sessions in the load balancer if you allow the polling fallback." },

        { type: "h2", text: "WebRTC: how two browsers find each other" },
        { type: "flow", caption: "Your server only introduces the two sides. Socket.IO is a common choice for the signalling step.", steps: [
            ["Caller", "creates an offer"],
            ["Signalling", "your server passes it on"],
            ["Callee", "creates an answer"],
            ["ICE", "both try network paths"],
            ["Media", "flows directly"],
        ] },
        { type: "ul", items: [
            ["STUN", "tells a browser its public address. Cheap to run."],
            ["TURN", "relays the media when a direct path is blocked. Some networks always need it, so production calls need a TURN server."],
            ["SFU", "a server that forwards streams. With more than three or four people, direct connections between everyone use too much upload bandwidth."],
        ] },

        { type: "h2", text: "Cleaning up a call" },
        { type: "code", lang: "javascript", code: `export function endCall(peer, stream) {
  stream.getTracks().forEach((track) => track.stop()); // turns the camera light off
  peer.close();
}` },

        { type: "h2", text: "Test on bad networks" },
        { type: "p", text: "A call between two laptops on office Wi-Fi proves little. Test on mobile data, behind a strict firewall, and while switching from Wi-Fi to mobile during the call." },
    ],
};

export default post;
