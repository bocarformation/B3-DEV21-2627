import { NextFunction, Request, Response } from "express";

export interface JsonApiResponse {
    success: boolean;
    data: any; 
    error?:{
        message: string;
        code: number;
    }
}

declare module "express-serve-static-core" {
    interface Response {
        // tout ce qu'il y a avant... 
        jsonSuccess(data: any, statusCode?: number): void; 
        jsonError(error:any, statusCode?: number): void; 
    }
}

export function JsonApiResponseMiddleware(req: Request, res: Response, next: NextFunction) {

    // res.status(201).json({message: "Le titre a bien été rempli"})
    res.jsonSuccess = (data: any, statusCode: number = 200) => {
        const response: JsonApiResponse = {
            success: true,
            data
        };
        res.status(statusCode).json(response);
    }

    res.jsonError = (error: any, statusCode: number = 400) => {
        const response: JsonApiResponse = {
            success: false,
            data: null,
            error: {
                message: error,
                code: statusCode
            }
        };
        res.status(statusCode).json(response);
    };
    next(); // Ne pas oublier pour ne pas rester dans une boucle infinie
}