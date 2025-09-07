const express = require("express");
const app = express();
const connect = require("./config/mongodbConnection");
const cookieParser = require("cookie-parser");
require("dotenv").config({ path: [".env.local", ".env"] });
const authRoute = require("./routes/authRoute");
const cors = require("cors");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:5173", // your frontend
    credentials: true,
  })
);
connect();

app.use("/api/auth", authRoute);

app.post("/check", function (req, res) {
  console.log(req.body);
});

app.listen("3000");
