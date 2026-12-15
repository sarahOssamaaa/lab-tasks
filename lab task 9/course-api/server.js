const express = require("express");
const mongoose = require("mongoose");
const courseRouter = require("./routes/courseRouter");

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI =
  process.env.MONGO_URI ||
    "mongodb+srv://<username>:<password>@<cluster>.mongodb.net/course_management?appName=Cluster0";

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Course Management API is running");
});

app.use("/api/courses", courseRouter);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Successful Connection to MongoDB");
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    process.exit(1);
  }
};

connectDB();