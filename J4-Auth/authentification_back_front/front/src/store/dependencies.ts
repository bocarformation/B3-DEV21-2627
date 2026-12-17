import type { ILoginGateway } from "../features/auth/api/interfaces/login-gateway.interface";
import type { IRegisterGateway } from "../features/auth/api/interfaces/register-gateway.interface";
import type { ISessionGateway } from "../features/auth/api/interfaces/session-gateway.interface";
import type { IFetchProjects } from "../features/projects/api/interfaces/fetch-projects.interface";

export type Dependencies = {
    registerGateway: IRegisterGateway;
    loginGateway: ILoginGateway;
    fetchProjects: IFetchProjects;
    sessionGateway: ISessionGateway;
};
