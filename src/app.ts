import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.routes";
import { errorHandler } from "./middleware/error.middleware";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Versioning (based on your PDF)
app.use("/api/v1", authRoutes);

app.use(errorHandler);

export default app;