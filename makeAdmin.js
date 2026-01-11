require("dotenv").config();
const db = require("./models");

(async () => {
  await db.sequelize.sync();

  await db.User.update(
    { role: "admin" },
    { where: { username: "admin" } }
  );

  console.log("User admin berhasil diubah jadi admin");
  process.exit();
})();
