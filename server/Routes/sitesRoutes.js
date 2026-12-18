import Router from "express";

import {
    createSites,
    getSites,
    updateSites,
    updateSiteStatus,
    deleteSites,
} from "../Controllers/Sites.js";
import { protect } from "../middleware/auth.js";


const sitesRouter = Router();

// GET all sites
sitesRouter.get("/",protect, getSites);

// CREATE site
sitesRouter.post("/", protect, createSites);

// UPDATE site
sitesRouter.put("/:id",protect, updateSites);

// UPDATE site status
sitesRouter.patch("/:id/status",protect, updateSiteStatus);

// DELETE site
sitesRouter.delete("/:id", deleteSites);

export default sitesRouter;