const usermodel = require("../models/User");
const bcrypt = require("bcrypt");   // ✅ fixed spelling
const generateToken = require("../utils/generateToken");

// REGISTER
module.exports.registerUser = async function (req, res) {
  try {
    const { firstName, lastName, email, password, role } = req.body;

    let user = await usermodel.findOne({ email });
    if (user) {
      return res.status(400).send({ error: "Email Already exists" });
    }

    const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash(password, salt);

    user = await usermodel.create({
      firstName,
      lastName,
      email,
      password: hashedPassword,  // ✅ save hashed password
      role,
    });

    const token = generateToken({ email });

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // ✅ secure only in prod
      sameSite: "lax", // ✅ prevent cross-site cookie issues
      maxAge: 30 * 24 * 60 * 60 * 1000,
    });

    res.status(201).send(user);
  } catch (error) {
    res.status(400).send({ error: error.message });
  }
};

// LOGIN
module.exports.loginUser = async function (req, res) {
  const { email, password } = req.body;
  try {
    const user = await usermodel.findOne({ email }); // ✅ fetch user
    if (!user) {
      return res.status(404).send({ error: "Email not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password); // ✅ compare hash
    if (!isMatch) {
      return res.status(401).send({ error: "Invalid credentials" });
    }

    const token = generateToken({ email });

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // ✅ fix for localhost
      sameSite: "lax",
      maxAge: 30 * 24 * 60 * 60 * 1000,
    });

    res.status(200).send(user);
  } catch (error) {
    res.status(400).send({ error: error.message });
  }
};

// LOGOUT
module.exports.logoutUser = function (req, res) {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  });
  res.send("Logout Successfully");
};

// PROFILE
module.exports.getuserProfile = async function (req, res) {
  try {
    const user = await usermodel.findOne({_id: req.params.id}).select("-password");
    res.status(200).send(user);
  } catch (error) {
    res.status(400).send({ error: error.message });
  }
};
