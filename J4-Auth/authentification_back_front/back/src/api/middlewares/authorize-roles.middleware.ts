import { NextFunction, Request, Response } from "express";
import { Role } from "../../domain/enums/role.enum";

export const authorizeRolesMiddleware = (...allowedRoles: Role[]) => (req: Request, res: Response, next: NextFunction) => {

    // currying
    if (!req.user) {
        return res.jsonError("Unauthorized", 401);
    }

    if(!allowedRoles.includes(req.user.role)) {
        return res.jsonError("Forbidden", 403);
    }

    next();
}

