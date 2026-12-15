import { NextFunction, Request, Response } from "express";
import { PublishProjectUseCase } from "../../application/usecases/publish-project.usecase";
import { MemoryProjectRepository } from "../../infrastructure/repositories/memory-project-repository";
import { UuidGenerator } from "../../shared/utils/uuid-generator";
import { User } from "../../domain/entities/user";
import { RequestValidator } from "../utils/validate-request";
import { ProjectInputsDTO } from "../dto/project.dto";

const projectRepository = new MemoryProjectRepository();
const idGenerator = new UuidGenerator();
const usecase = new PublishProjectUseCase(projectRepository, idGenerator);

export const publishProject = async (req: Request, res: Response, next: NextFunction) => {
    try {

        const {errors, input } = await RequestValidator(ProjectInputsDTO, req.body);

        // if(req.body.title.trim() === "" ||  !req.body.title()){
        //     return res.status(400).json("Title should not be empty")
        // }
        if(errors) {
            return res.status(400).json({errors})
        }

    
        const id = await usecase.execute({
            title: input.title, 
            description: input.description, 
            skills: input.skills,
            user: new User({ id: "1" })
        });

        return res.status(201).json({id});

    } catch (error) {
        next(error)
    }
}