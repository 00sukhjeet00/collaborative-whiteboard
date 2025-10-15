const RoomDraw = require("../models/RoomDraw");

const draws = async (req, res) => {
  try {
    const { roomId } = req.params;
    const draws = await RoomDraw.find({ room: roomId }).sort({ createdAt: -1 });
    res.status(200).json(draws);
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
};
module.exports = { draws };
