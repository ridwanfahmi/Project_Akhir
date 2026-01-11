const db = require("../models");

module.exports = async (req, res, next) => {
  const apiKey = req.headers["x-api-key"];

  if (!apiKey) {
    return res.status(403).json({
      message: "API Key is required"
    });
  }

  const user = await db.User.findOne({
    where: { apiKey }
  });

  if (!user) {
    return res.status(401).json({
      message: "Invalid API Key"
    });
  }

  req.apiUser = user;
  next();
};
