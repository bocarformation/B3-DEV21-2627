import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware";
import { projectsList } from "../controllers/project.controller";
import { authorizeRolesMiddleware } from "../middlewares/authorize-roles.middleware";
import { Role } from "../../domain/enums/role.enum";

const router = Router();

router.get("/", authMiddleware, authorizeRolesMiddleware(Role.ADMIN), projectsList);

export {router as projectRouter}; 