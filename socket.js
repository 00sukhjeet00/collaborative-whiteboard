const { Server } = require("socket.io");
const RoomDraw = require("./models/RoomDraw");
const { verifySocketToken } = require("./middleware/auth");

const roomUsers = {};

function initSocket(serverInstance) {
  const io = new Server(serverInstance, {
    cors: { origin: "*" },
  });

  io.use(async (socket, next) => {
    const token = socket.handshake.auth.token;
    const user = await verifySocketToken(token);
    if (!user) return next(new Error("Authentication error"));
    socket.user = user;
    next();
  });

  io.on("connection", (socket) => {
    console.log("socket connected", socket.id, "user:", socket.user.email);

    socket.on("join_room", async ({ roomId }) => {
      try {
        if (!roomId) return;
        socket.join(roomId);
        if (!roomUsers[roomId]) roomUsers[roomId] = {};
        roomUsers[roomId][socket.id] = socket.user;
        io.to(roomId).emit("room_users", Object.values(roomUsers[roomId]));

        const drawings = await RoomDraw.find({ roomId }).sort({ createdAt: 1 });
        socket.emit("load_drawings", drawings);
      } catch (error) {
        console.log("Join room error:", error);
      }
    });

    socket.on("draw", async (data) => {
      try {
        const { roomId, type, start } = data;
        if (!roomId || !type || !start) return;
        socket.to(roomId).emit("draw", {
          ...data,
          drawnBy: socket.user._id.toString(),
          drawnByName: socket.user.name,
        });

        const payload = {
          roomId,
          drawnBy: socket.user._id,
          tool: data.tool,
          color: data.color,
          size: data.size,
          points: data.tool === "pen" ? data.points : [],
          x: data.x,
          y: data.y,
          w: data.w,
          h: data.h,
          r: data.r,
        };
        await RoomDraw.create(payload);
      } catch (error) {
        console.log("Drawing error:", error);
      }
    });

    socket.on("clear_board", async ({ roomId }) => {
      try {
        if (!roomId) return;
        await RoomDraw.deleteMany({ roomId });
        io.to(roomId).emit("clear_board");
      } catch (error) {
        console.log("Clear board error:", error);
      }
    });

    socket.on("disconnecting", () => {
      const rooms = Array.from(socket.rooms);
      rooms.forEach((roomId) => {
        if (roomUsers[roomId]) {
          delete roomUsers[roomId][socket.id];
          socket
            .to(roomId)
            .emit("room_users", Object.values(roomUsers[roomId]));
        }
      });
    });
  });
}

module.exports = { initSocket };
