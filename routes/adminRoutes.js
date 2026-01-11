const express = require("express");
const router = express.Router();
const authJwt = require("../middlewares/authJwt");
const requireRole = require("../middlewares/requireRole");
const admin = require("../controllers/adminController");

router.post(
  "/fetch-songs",
  authJwt,
  requireRole("admin"),
  admin.fetchSongs
);

module.exports = router;
