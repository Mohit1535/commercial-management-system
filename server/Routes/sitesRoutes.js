import Router from "Router";
import { createSites, getSites, updateSites, deleteSites } from "../Controllers/Sites";

const sitesRouter=Router();

sitesRouter.get("/",getSites);
sitesRouter.post("/",createSites);
sitesRouter.put("/:id",updateSites);
sitesRouter.delete("/:id",deleteSites);

export default sitesRouter;