import Router from "express";
import { getSupervisor, createSupervisor, deleteSupervisor, updateSupervisor } from "../Controllers/Supervisor.js";

const supervisorRouter=Router();

supervisorRouter.get("/",getSupervisor);
supervisorRouter.post("/",createSupervisor);
supervisorRouter.get("/",updateSupervisor);
supervisorRouter.get("/",deleteSupervisor);

export default supervisorRouter;