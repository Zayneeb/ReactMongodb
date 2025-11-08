import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const mongoUri = process.env.MONGO_URI || "mongodb://localhost:27017/mernapp";
await mongoose.connect(mongoUri);

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, mongo: mongoose.connection.readyState === 1 });
});

const PORT = process.env.PORT || 9000;
app.listen(PORT, () => console.log(`Server running on :${PORT}`));
