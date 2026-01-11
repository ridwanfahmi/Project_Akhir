const express = require("express");
const router = express.Router();
const auth = require("../controllers/authController");
const authJwt = require("../middlewares/authJwt");

router.get("/me", authJwt, auth.me);
router.post("/register", auth.register);
router.post("/login", auth.login);

module.exports = router;
