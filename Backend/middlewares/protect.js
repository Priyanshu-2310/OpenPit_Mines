const jwt = require("jsonwebtoken");
const usermodel = require("../models/User");

// Middleware to protect routes
module.exports.protect = async (req, res, next) => {
  // 1. Check if token exists in cookies
  if (!req.cookies.token) {
    return res.status(401).send({ error: "You are not logged in" });
  }

  try {
    // 2. Verify token
    const data = jwt.verify(req.cookies.token, process.env.JWT_SECRET);

    // 3. Find the user and attach to request (excluding password)
    req.user = await usermodel.findOne({ email: data.email }).select("-password");

    if (!req.user) {
      return res.status(401).send({ error: "User not found" });
    }

    // 4. Move to next middleware
    next();
  } catch (err) {
    return res.status(401).send({ error: "Token is not valid" });
  }
};
