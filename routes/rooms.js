const router = require("express").Router();
const roomController = require("../controller/rooms");
const { protect } = require("../middleware/auth");

router.get("/", roomController.getRooms);
router.post("/", protect, roomController.createRoom);
router.get("/:id", roomController.getRoomById);

module.exports = router;
