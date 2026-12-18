
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

import supervisorRouter from "./Routes/supervisorRoutes.js";
import sitesRouter from "./Routes/sitesRoutes.js";
import loginRouter from "./Routes/loginRouter.js";
import requirementRouter from "./Routes/requirementsRoute.js";

import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const app = express();

// Define __dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Upload directory
const uploadDirectory = path.join(__dirname, "uploads");

app.use(cors());
app.use(express.json());

// Static file serving
app.use("/uploads", express.static(uploadDirectory));

// API Routes
app.use("/api/supervisors", supervisorRouter);
app.use("/api/sites", sitesRouter);
app.use("/api/auth", loginRouter);
app.use("/api/requirements", requirementRouter);

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Commercial API is running",
    success: true,
  });
});

const PORT = process.env.PORT || 4000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log("Upload directory:", uploadDirectory);
  });
};

startServer();
