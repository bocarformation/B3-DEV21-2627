import { Project } from "../../domain/entities/project";
import {IProjectRepository} from "../../domain/interfaces/project-repository.interface"

export class MemoryProjectRepository implements IProjectRepository {
    public projects: Project[] = [];

    async save(project: Project) {
        this.projects.push(project);
    }

    async findById(id: string) {
        return this.projects.find(p =>  p.props.id === id) ?? null;
    }


}