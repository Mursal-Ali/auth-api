require("dotenv").config();
const app = require("./app");
const connectDB = require("./config/db");

// mongoDB now connected
connectDB();


// test route
app.get("/", (req, res) => {
  res.send("API now running...");
});

// starting the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Your server is running on port ${PORT}`);
});
