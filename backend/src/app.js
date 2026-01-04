import express from "express";
import cors from "cors";

import authRoutes from "./routes/authRoutes.js";
import sourceRoutes from "./routes/sourceRoutes.js";
import leadRoutes from "./routes/leadRoutes.js";
import publicRoutes from "./routes/publicRoutes.js";

const app = express();

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
}));

// 🔥 THIS LINE FIXES 204 ISSUE
app.options("*", cors());

app.use(express.json({ limit: "1mb" }));

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/api/auth", authRoutes);
app.use("/api/sources", sourceRoutes);
app.use("/api/leads", leadRoutes);
app.use("/api/public", publicRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Not found" });
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: "Internal server error" });
});

export default app;
