const express = require("express");
const router = express.Router();

const TaskController = require("../controllers/task.controller");

router.get("/", TaskController.index);
router.get("/:id", TaskController.show);
router.post("/", TaskController.store);
router.put("/:id", TaskController.update);
router.delete("/:id",TaskController.delete);

module.exports = router;
