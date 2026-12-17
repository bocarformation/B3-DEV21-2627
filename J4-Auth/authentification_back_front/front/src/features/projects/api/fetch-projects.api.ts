
import type { ProjectsModel } from "../model/projects.model";
import type { IFetchProjects } from "./interfaces/fetch-projects.interface";
import { httpClient } from "../../../shared/http-client";

export class FetchProjectsApi implements IFetchProjects {
    async fetch(): Promise<ProjectsModel.Project[]> {
        const response = await httpClient.get("/projects");

        return response.data.data
    }
}