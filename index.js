require("dotenv").config();

const express = require("express");
const app = express();
const db = require("./models");


app.use(express.json());
app.use(express.static("public"));
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.redirect("/login.html");
});


app.use("/auth", require("./routes/authRoutes"));
app.use("/songs", require("./routes/songRoutes"));
app.use("/admin", require("./routes/adminRoutes"));
app.use("/admin/songs", require("./routes/adminSongRoutes"));


db.sequelize.sync().then(() => {
  app.listen(3000, () => console.log("MusicHub API running on port 3000"));
});