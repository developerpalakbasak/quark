import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import cors from "cors"
import { connectDB } from "./config/db.js";
import cookieParser from "cookie-parser";
import "dotenv/config";
import { socketHandler } from "./socket/socket.js";
import morgan from "morgan";
import errorHandler from "./middleware/errorHandler.js";
import { authGithub, authGithubCallback, getGithubRepos, profile } from "./controller/user.controller.js";
import { protect } from './middleware/auth.middleware.js';


const app = express();
const httpServer = createServer(app);

// Enable CORS for your Next.js frontend
const io = new Server(httpServer, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
    credentials: true,
  },
});

app.use(cookieParser());
app.use(morgan("dev"));
app.use(
  cors({
    origin: "http://localhost:3000", // your frontend URL
    credentials: true, // needed if sending cookies
  })
);
app.use(express.json());
connectDB();

app.get("/api", (req, res) => {
  res.send("api is running")
});

app.get("/api/auth/github", authGithub);
app.get("/api/auth/github/callback", authGithubCallback);

app.get("/api/profile", profile);
app.get("/api/github/projects", protect, getGithubRepos);


// global errorhandler
app.use(errorHandler);

socketHandler(io);

const port = process.env.MAIN_SERVER_PORT || 8000
// Start server
httpServer.listen(port, () => {
  console.log(`🚀 Server running on port ${port}`);
});
