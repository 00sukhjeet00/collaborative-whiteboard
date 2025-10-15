const mongoose = require("mongoose");

const drawSchema = new mongoose.Schema({
  roomId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Room",
    required: true,
  },
  drawnBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  tool: {
    type: String,
    enum: ["pen", "rect", "circle", "line"],
    default: "pen",
  },
  color: { type: String, default: "#000" },
  size: { type: Number, default: 2 },
  points: [Number], // for pen strokes
  x: Number, // start x
  y: Number, // start y
  w: Number, // width (for rect)
  h: Number, // height (for rect)
  r: Number, // radius (for circle)
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("RoomDraw", drawSchema);
