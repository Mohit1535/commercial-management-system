import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import supervisorRouter from "./Routes/supervisorRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/supervisors",supervisorRouter);
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Commercial API is running",
        success: true
    });
});

const PORT = process.env.PORT || 4000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
};

startServer();