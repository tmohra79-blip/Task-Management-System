const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors")
const path = require("path");

const server = express();

mongoose
  .connect("mongodb://127.0.0.1:27017/TaskManager")
  .then(() => console.log("Connected to MongoDB successfully"))
  .catch((err) => console.log("DB Connection Error:", err));


server.use(cors()); 
server.use(express.json());
server.use("/uploads", express.static(path.join(__dirname, "uploads")))


const authRoute = require("./routes/auth.route");
const userRoute = require("./routes/user.route");
const taskRoute = require("./routes/task.route");

server.use("/auth", authRoute);
server.use("/users", userRoute); 
server.use("/tasks", taskRoute); 

const { errhandler } = require("./middlewares/err.handler.middleware");
server.use(errhandler);

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on http://127.0.0.1:${PORT}`);
});
