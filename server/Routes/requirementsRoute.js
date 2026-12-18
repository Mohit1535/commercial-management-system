import Router from "express"
import { protect } from "../middleware/auth.js";
import { createRequirements, deleteRequirements, getRequirements, updateRequirements } from "../Controllers/Requirements.js";
import upload from "../middleware/upload.js";

const requirementRouter=Router();

requirementRouter.get("/",protect,getRequirements)
requirementRouter.post("/",protect,upload.single("uploadImage"),createRequirements)
requirementRouter.put("/:id",protect,upload.single("uploadImage"),updateRequirements)
requirementRouter.delete("/:id",protect,deleteRequirements)

export default requirementRouter;