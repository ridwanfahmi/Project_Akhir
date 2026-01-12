const express = require("express");
const router = express.Router();

const authJwt = require("../middlewares/authJwt");
const isAdmin = require("../middlewares/isAdmin");
const controller = require("../controllers/songController");

/* CREATE */
router.post("/", authJwt, isAdmin, controller.createSong);

/* UPDATE */
router.put("/:id", authJwt, isAdmin, controller.updateSong);

/* DELETE */
router.delete("/:id", authJwt, isAdmin, controller.deleteSong);

/* SYNC LAST.FM */
router.post("/sync", authJwt, isAdmin, controller.syncSongs);

module.exports = router;
