const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

app.use(express.json());

// make io accessible in controllers
app.set("io", io);

// routes
const dataRoutes = require("./routes/dataRoutes");
app.use("/api", dataRoutes);

// socket connection
io.on("connection", (socket) => {
  console.log("⚡ Client connected");

  socket.on("disconnect", () => {
    console.log("❌ Client disconnected");
  });
});

server.listen(3000, () => {
  console.log("🚀 Server running on port 3000");
});