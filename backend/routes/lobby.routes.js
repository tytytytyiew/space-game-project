const router = require("express").Router();
const controller = require("../controllers/lobby.controller");

router.get("/", controller.list);
router.post("/", controller.create);
router.get("/:code", controller.get);
router.post("/:code/join", controller.join);
router.post("/:code/leave", controller.leave);

module.exports = router;
