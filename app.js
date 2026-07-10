const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");

const app = express();

// middleware
app.use(express.json());
app.use(cors());

// routing goes here
app.use("/api/auth", authRoutes);

module.exports = app;
