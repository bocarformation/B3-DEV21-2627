import { Router } from "express";
import { publishProject } from "../controllers/project.controllers";

const router = Router();

router.post("/project", publishProject);

export {router as projectRoutes}; 