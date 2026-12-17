import type { ILoginGateway } from "../features/auth/api/interfaces/login-gateway.interface";
import type { IRegisterGateway } from "../features/auth/api/interfaces/register-gateway.interface";

export type Dependencies = {
    registerGateway: IRegisterGateway;
    loginGateway: ILoginGateway;
};
