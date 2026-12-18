const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

const taskRoutes = require("./routes/taskRoutes");
app.use("/api/tasks", taskRoutes);

// Test API
app.get("/", (req, res) => {
  res.send("Task Management API is running!");
});

// Server
const PORT = process.env.PORT || 5000;

const serverconnect = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Error connecting to server:", error.message);
  }
};

serverconnect();
