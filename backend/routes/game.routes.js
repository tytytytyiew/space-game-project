const router = require("express").Router();
const controller = require("../controllers/game.controller");

router.get("/maps/default", controller.getMap);
router.post("/games/single", controller.createSingle);

module.exports = router;
