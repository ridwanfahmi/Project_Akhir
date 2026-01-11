const router = require("express").Router();
const auth = require("../middlewares/authJwt");
const admin = require("../middlewares/requireRole");
const c = require("../controllers/book.controller");

router.get("/", auth, c.getAll);
router.get("/:id", auth, c.getById);
router.post("/", auth, admin, c.create);
router.put("/:id", auth, admin, c.update);
router.delete("/:id", auth, admin, c.delete);

module.exports = router;
