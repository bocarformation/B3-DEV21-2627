import { NextFunction, Request, Response } from "express";
import { TokenPayload } from "../../application/security/token-payload";
import { extractToken } from "../utils/extract-token";
import container from "../config/dependency-injection";

declare module "express-serve-static-core" {
    interface Request {
        user?: TokenPayload;
    }
}


export const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
    const token = extractToken(req.headers.authorization ?? "");

    if(!token){
        return res.jsonError("Unauthorized", 401);
    }

    try {
        const user = await container.resolve("authenticator").authenticate(token);

        req.user = {
            userId: user.props.id,
            role: user.props.role,
            email: user.props.email
        }
    } catch (error) {
        // Invalid token, "Token expired" ou "User not found" => 401 et pas des erreurs 500
        return res.jsonError(error.message, 401)
    }

    next();
}