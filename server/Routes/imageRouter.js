import { Router } from "express";
import upload from "../middleware/upload.js";
import { uploadImage } from "../Controllers/Image.js";

const imageRouter = Router();

imageRouter.post("/uploads", upload.single("uploadImage"), uploadImage);

export default imageRouter;