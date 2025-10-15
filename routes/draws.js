const router = require("express").Router();
const drawController = require("../controller/draws");

router.get("/:roomId", drawController.draws);

module.exports = router;
