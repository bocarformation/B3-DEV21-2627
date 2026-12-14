import { SkillSet } from "../../domain/skill/skill-set";
import {Skill} from "../../domain/skill/value-objects/skill";
import { Project } from "../../domain/entities/project";
import {IProjectRepository} from "../../domain/interfaces/project-repository.interface";
import {IIdGenerator} from "../../domain/interfaces/id-generator.interface";

interface PublishProjectPayload {
    title: string;
    description: string;
    skills: string[]
}

export class PublishProjectUseCase {

    constructor(
        private readonly projectRepository: IProjectRepository,
        private readonly idGenerator: IIdGenerator
    ) {}

    async execute(payload: PublishProjectPayload) {

        const id = this.idGenerator.generate();

        if(!payload.title) {
            throw new Error("Title is required")
        }

        if(!payload.description){
            throw new Error("Description is required")
        }

        const skills = payload.skills.map(skill => new Skill(skill, true));
        const skillSet = new SkillSet(skills)

        if(!skillSet.hasAtLeast(2)){
            throw new Error("At least two different skills are required");
        }

        const project = new Project({
            id,
            title: payload.title, 
            description: payload.description,
            skills,
        })
        await this.projectRepository.save(project);

        return id;
    }
}