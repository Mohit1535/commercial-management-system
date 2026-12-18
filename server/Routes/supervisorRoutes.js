import express from "express";

import {
  getSupervisor,
  createSupervisor,
  deleteSupervisor,
  updateSupervisor,
  getMySupervisor
} from "../Controllers/Supervisor.js";

import { protectAdmin, protect } from "../middleware/auth.js";

const supervisorRouter = express.Router();

// Get all supervisors

supervisorRouter.get("/my-supervisors", protect, getMySupervisor);

// Admin routes
supervisorRouter.get("/", protect, protectAdmin, getSupervisor);

supervisorRouter.post("/", protect, protectAdmin, createSupervisor);

supervisorRouter.put("/:id", protect, protectAdmin, updateSupervisor);

supervisorRouter.delete("/:id", protect, protectAdmin, deleteSupervisor);

export default supervisorRouter;