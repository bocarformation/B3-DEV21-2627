import { NextFunction, Request, Response } from "express";
import { extractToken } from "./extract-token";
import container from "../config/dependency-injection";


declare module "express-serve-static-core" {
    interface Request {
        user?: any
    }
}

export const authenticationMiddleware = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const authorization = req.headers.authorization;
        if(!authorization) return res.jsonError("Missing authorization header", 401);

        const token = extractToken(authorization);
        if(!token) return res.jsonError("Invalid authorization header", 401);

        const user = await container.resolve("authenticator").authenticate(token).catch(() => null);
        if(!user) return res.jsonError("Invalid credentials", 401);

        req.user = user;
        next();

    } catch (error) {
        next(error);
    }
}