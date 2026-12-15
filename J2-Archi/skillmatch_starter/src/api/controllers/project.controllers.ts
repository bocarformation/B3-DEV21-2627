import { NextFunction, Request, Response } from "express";
import { RequestValidator } from "../utils/validate-request";
import { ProjectInputsDTO } from "../dto/project.dto";
import container from "../config/dependency-injection";



export const publishProject = async (req: Request, res: Response, next: NextFunction) => {
    try {

        const {errors, input } = await RequestValidator(ProjectInputsDTO, req.body);

        // if(req.body.title.trim() === "" ||  !req.body.title()){
        //     return res.status(400).json("Title should not be empty")
        // }
        if(errors) {
            return res.jsonError(errors); // statusCode par défaut 400
        }

    
        const id = await container.resolve("publishProjectUsecase").execute({
            title: input.title, 
            description: input.description, 
            skills: input.skills,
            user: req.user, // l'utilisateur authentifié, posé par authenticationMiddleware
        });

        return res.jsonSuccess({id}, 201);
    } catch (error) {
        next(error)
    }
}