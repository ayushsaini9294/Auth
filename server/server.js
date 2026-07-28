import 'dotenv/config';
import dns from "dns";

// Use Google & Cloudflare DNS to bypass ISP/network DNS blocks (fixes Atlas SRV lookup)
dns.setServers(["8.8.8.8", "1.1.1.1"]);
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authroutes.js";
import cookieParser from "cookie-parser";

const app = express();

app.use(cookieParser());

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(express.json());

app.use("/api", authRoutes);

app.get("/", (req, res) => {
    res.send("Server is running");
});

connectDB();

// Global error handler
app.use((err, req, res, next) => {
    console.error("[Unhandled Error]:", err);
    res.status(err.status || 500).json({
        message: err.message || "Internal Server Error"
    });
});

app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});