const jwt = require("jsonwebtoken");
const crypto = require("crypto");

const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || "1d",
  });
};

const generateResetToken = () => {
  return crypto.randomBytes(32).toString("hex");
};

const hashResetToken = (resetToken) => {
  return crypto.createHash("sha256").update(resetToken).digest("hex");
};

module.exports = {
  generateToken,
  generateResetToken,
  hashResetToken,
};
