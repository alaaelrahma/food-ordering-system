const jwt = require("jsonwebtoken");
const User = require("../models/User");

const optionalAuth = async (req, res, next) => {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) return next();

  try {
    const token = header.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "food-ordering-secret");
    const user = await User.findById(decoded.id);
    if (user) req.user = user;
  } catch {
    /* optional */
  }
  next();
};

module.exports = optionalAuth;
