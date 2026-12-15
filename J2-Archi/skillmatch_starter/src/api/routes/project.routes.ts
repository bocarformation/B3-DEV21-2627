import { Router } from "express";
import { publishProject } from "../controllers/project.controllers";
import { authenticationMiddleware } from "../middlewares/authentication.middleware";

const router = Router();

router.post("/project", authenticationMiddleware, publishProject);

export {router as projectRoutes}; 