const express = require("express");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Backend API is running successfully!"
  });
});

const PORT = process.env.PORT || 5000;
const taskRoutes = require("./src/routes/task.routes");
app.use("/api/v1/tasks", taskRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
