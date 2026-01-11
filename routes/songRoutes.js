const express = require("express");
const router = express.Router();

const authJwt = require("../middlewares/authJwt");
const apiKeyAuth = require("../middlewares/apiKeyAuth");
const song = require("../controllers/songController");

// 🔥 JWT + API KEY
router.get("/", authJwt, apiKeyAuth, song.getAllSongs);

module.exports = router;
